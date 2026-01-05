import { Box, Typography } from '@mui/material';
import Button from 'components/ui/Button';
import Modal from 'components/ui/Modal';
import { useSnackbar } from 'notistack';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { deleteNews, getAllNews, News, NewsResponse } from 'services/newsApi';
import AddNewsModal from './AddNewsModal';
import TableNews from './TableNews';

const AllNewsTemplate = () => {
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();
  const [isShowAddNews, setIsShowAddNews] = useState<boolean>(false);
  const [newsList, setNewsList] = useState<News[]>([]);
  const [totalRows, setTotalRows] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [editingNews, setEditingNews] = useState<News | null>(null);

  const loadNews = async () => {
    try {
      const res: NewsResponse = await getAllNews(page, limit);
      if (res.success && res.news) {
        setNewsList(res.news);
        setTotalRows(res.total || 0);
      }
    } catch (error: any) {
      enqueueSnackbar(error?.message || t('pages/news:failedToLoadNews', { defaultValue: 'Failed to load news' }), { variant: 'error' });
    }
  };

  useEffect(() => {
    loadNews();
  }, [page, limit]);

  const handleDelete = async (newsId: string) => {
    if (!window.confirm(t('pages/news:deleteNews', { defaultValue: 'Are you sure you want to delete this news?' }))) {
      return;
    }
    try {
      const res = await deleteNews(newsId);
      if (res.success) {
        enqueueSnackbar(t('pages/news:deleteNewsSuccess', { defaultValue: 'News deleted successfully' }), { variant: 'success' });
        loadNews();
      }
    } catch (error: any) {
      enqueueSnackbar(error?.message || t('pages/news:failedToDeleteNews', { defaultValue: 'Failed to delete news' }), { variant: 'error' });
    }
  };

  const handleEdit = (news: News) => {
    setEditingNews(news);
    setIsShowAddNews(true);
  };

  const handleCloseModal = () => {
    setIsShowAddNews(false);
    setEditingNews(null);
  };

  const handleAddSuccess = () => {
    loadNews();
    handleCloseModal();
  };

  const handleChangeLimitPerPage = (currentLimit: number) => {
    if (limit === currentLimit) return;
    setLimit(currentLimit);
    setPage(1);
  };

  const handleChangePage = (currentPage: number) => {
    if (page === currentPage) return;
    setPage(currentPage);
  };

  return (
    <Box className="p-6">
      <Box className="flex justify-between items-center mb-6">
        <Typography variant="h5">{t('pages/news:title', { defaultValue: 'News Management' })}</Typography>
        <Button variant="contained" onClick={() => setIsShowAddNews(true)}>
          {t('pages/news:addNews', { defaultValue: 'Add News' })}
        </Button>
      </Box>

      <TableNews
        newsList={newsList}
        page={page}
        limit={limit}
        totalRows={totalRows}
        handleChangeLimitPerPage={handleChangeLimitPerPage}
        handleChangePage={handleChangePage}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      {isShowAddNews && (
        <Modal open={isShowAddNews} onClose={handleCloseModal}>
          <AddNewsModal
            news={editingNews}
            onClose={handleCloseModal}
            onSuccess={handleAddSuccess}
          />
        </Modal>
      )}
    </Box>
  );
};

export default AllNewsTemplate;

