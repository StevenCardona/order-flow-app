import {
  normalizePagination,
  toPaginateRepoParams,
} from '@/infrastructure/types/paginate-request';
import { buildPaginatedResult, IPaginatedResult } from '@/infrastructure/types/paginate-response';
import type { Prisma } from '@/persistence/prisma/generated/prisma/client';
import { IUserRepository } from '@/persistence/types/interfaces/auth/iuser.repository';
import { toUserResponse } from '../shared/user.mapper';
import { UserResponseDTO } from '../shared/user.response';
import {
  GetUsersPaginatedRequest,
  USERS_ALLOWED_ORDER_BY,
} from './get-users-paginated.model';

export class GetUsersPaginatedUseCase {
  constructor(private readonly repository: IUserRepository) {}

  async execute(request: GetUsersPaginatedRequest): Promise<IPaginatedResult<UserResponseDTO>> {
    const pagination = normalizePagination(request, {
      allowedOrderBy: USERS_ALLOWED_ORDER_BY,
    });
    const where = this.buildWhere(request);

    const { data, total } = await this.repository.getPaginated(
      toPaginateRepoParams<Prisma.UserWhereInput, Prisma.UserOrderByWithRelationInput>(
        pagination,
        where,
      ),
    );

    return buildPaginatedResult(data.map(toUserResponse), total, pagination.page, pagination.pageSize);
  }

  private buildWhere(request: GetUsersPaginatedRequest): Prisma.UserWhereInput | undefined {
    const filters = request.filters;
    const where: Prisma.UserWhereInput = {};

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }
    if (filters?.mustChangePassword !== undefined) {
      where.mustChangePassword = filters.mustChangePassword;
    }

    const searchTerm = request.searchTerm?.trim();
    if (searchTerm) {
      where.OR = [
        { username: { contains: searchTerm, mode: 'insensitive' } },
        { email: { contains: searchTerm, mode: 'insensitive' } },
        { fullName: { contains: searchTerm, mode: 'insensitive' } },
        { document: { contains: searchTerm, mode: 'insensitive' } },
      ];
    }

    return Object.keys(where).length > 0 ? where : undefined;
  }
}
