import { Box, Typography } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import Button from 'components/ui/Button';
import Table from 'components/ui/Table';
import { useTranslation } from 'react-i18next';
import { News } from 'services/newsApi';
import { formatDates } from 'utils/helper';

type TableNewsPropType = {
  newsList: News[];
  page: number;
  limit: number;
  totalRows: number;
  handleChangeLimitPerPage: (currentLimit: number) => void;
  handleChangePage: (currentPage: number) => void;
  onDelete: (newsId: string) => void;
  onEdit: (news: News) => void;
};

const TableNews = (props: TableNewsPropType) => {
  const { t } = useTranslation();
  const {
    newsList,
    page,
    limit,
    totalRows,
    handleChangeLimitPerPage,
    handleChangePage,
    onDelete,
    onEdit,
  } = props;

  const columns: GridColDef[] = [
    {
      field: 'title',
      sortable: false,
      minWidth: 300,
      flex: 1,
      headerName: t('pages/news:newsTitle', { defaultValue: 'Title' }),
    },
    {
      field: 'category',
      sortable: false,
      minWidth: 120,
      headerName: t('pages/news:category', { defaultValue: 'Category' }),
      renderCell: (params: GridRenderCellParams) => (
        <Typography className="text-sm">
          {params.value === 'tech' ? 'Tech' : 'General'}
        </Typography>
      ),
    },
    {
      field: 'author',
      sortable: false,
      minWidth: 150,
      headerName: t('pages/news:author', { defaultValue: 'Author' }),
    },
    {
      field: 'status',
      sortable: false,
      minWidth: 100,
      headerName: t('pages/news:status', { defaultValue: 'Status' }),
      renderCell: (params: GridRenderCellParams) => (
        <Typography className="text-sm capitalize">{params.value || 'active'}</Typography>
      ),
    },
    {
      field: 'createdAt',
      sortable: false,
      minWidth: 180,
      headerName: t('shared/common:createdAt', { defaultValue: 'Created At' }),
      valueFormatter: (params) => {
        if (!params.value) return '';
        return formatDates(params.value, 'datetime');
      },
    },
    {
      field: 'actions',
      sortable: false,
      minWidth: 150,
      headerName: t('shared/common:actions', { defaultValue: 'Actions' }),
      renderCell: (params: GridRenderCellParams<News>) => (
        <Box className="flex gap-2">
          <Button
            variant="outlined"
            size="small"
            onClick={() => onEdit(params.row)}
          >
            {t('shared/common:edit', { defaultValue: 'Edit' })}
          </Button>
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => onDelete(params.row._id)}
          >
            {t('shared/common:delete', { defaultValue: 'Delete' })}
          </Button>
        </Box>
      ),
    },
  ];

  const rows = newsList.map((news) => ({
    id: news._id,
    ...news,
  }));

  return (
    <Table
      rows={rows}
      columns={columns}
      currentPage={page}
      pageSize={limit}
      totalPage={Math.ceil(totalRows / limit)}
      onChangePage={handleChangePage}
      onChangeRowsPerPage={handleChangeLimitPerPage}
      hasPagination
      getRowId={(row) => row._id}
    />
  );
};

export default TableNews;

