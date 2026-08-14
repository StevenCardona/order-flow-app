interface TableResultsCountProps {
  page: number;
  pageSize: number;
  total: number;
}

export default function TableResultsCount({ page, pageSize, total }: TableResultsCountProps) {
  if (total === 0) {
    return <p className="text-sm text-muted-foreground">0 resultados</p>;
  }

  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <p className="text-sm text-muted-foreground">
      Mostrando {from} – {to} de {total}
    </p>
  );
}
