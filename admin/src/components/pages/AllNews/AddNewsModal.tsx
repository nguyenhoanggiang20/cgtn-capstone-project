import { Icon } from '@iconify/react';
import { Typography, LinearProgress } from '@mui/material';
import { Box } from '@mui/system';
import Button from 'components/ui/Button';
import DropDown from 'components/ui/Dropdown';
import TextField from 'components/ui/TextField';
import { useFormik } from 'formik';
import { useSnackbar } from 'notistack';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { createNews, News, updateNews } from 'services/newsApi';
import { uploadFile, deleteFile } from 'services/appApi';
import { CustomModal } from '../AllCoupon/style';

interface AddNewsModalProps {
  news?: News | null;
  onClose: () => void;
  onSuccess: () => void;
}

const fileExtensions: string[] = ['png', 'jpg', 'jpeg'];

const AddNewsModal = ({ news, onClose, onSuccess }: AddNewsModalProps) => {
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();
  const isEdit = !!news;
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: news?.title || '',
      content: news?.content || '',
      excerpt: news?.excerpt || '',
      category: news?.category || 'general',
      author: news?.author || '',
      status: news?.status || 'active',
      image: news?.image || undefined,
    },
    onSubmit: async (values) => {
      try {
        if (isEdit && news?._id) {
          await updateNews(news._id, values);
          enqueueSnackbar(t('pages/news:updateNewsSuccess', { defaultValue: 'News updated successfully' }), { variant: 'success' });
        } else {
          await createNews(values);
          enqueueSnackbar(t('pages/news:createNewsSuccess', { defaultValue: 'News created successfully' }), { variant: 'success' });
        }
        onSuccess();
      } catch (error: any) {
        enqueueSnackbar(error?.message || t('pages/news:failedToSaveNews', { defaultValue: 'Failed to save news' }), { variant: 'error' });
      }
    },
  });

  const { values, handleChange, handleSubmit, handleBlur, errors, touched, setFieldValue } = formik;

  const checkFileType = (type: string) => {
    const isImage = fileExtensions.some((ex: string) => type.includes(ex));
    if (!isImage) {
      enqueueSnackbar(t('pages/news:invalidImageType', { defaultValue: 'Only png, jpg, jpeg files are accepted' }), { variant: 'error' });
      return false;
    }
    return true;
  };

  const uploadNewsImage = async (file: File) => {
    if (!checkFileType(file.type)) return;

    setUploading(true);
    setProgress(0);
    const timer = setInterval(() => {
      setProgress((oldProgress: number) => {
        const diff = Math.random() * 20;
        return Math.min(oldProgress + diff, 100);
      });
    }, 200);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'news');
      const response: any = await uploadFile(formData);
      clearInterval(timer);
      setProgress(0);
      setUploading(false);

      if (!response.success) {
        enqueueSnackbar(response.message, { variant: 'error' });
        return;
      }

      enqueueSnackbar(t('pages/news:uploadImageSuccess', { defaultValue: 'Image uploaded successfully' }), { variant: 'success' });
      setFieldValue('image', response.image);
    } catch (error: any) {
      clearInterval(timer);
      setProgress(0);
      setUploading(false);
      enqueueSnackbar(error?.message || 'Upload failed', { variant: 'error' });
    }
  };

  const deleteNewsImage = async () => {
    if (!values.image?.public_id) return;

    try {
      const response: any = await deleteFile(values.image.public_id);
      if (!response.success) {
        enqueueSnackbar(response.message, { variant: 'error' });
        return;
      }
      enqueueSnackbar(t('pages/news:deleteImageSuccess', { defaultValue: 'Image deleted successfully' }), { variant: 'success' });
      setFieldValue('image', undefined);
    } catch (error: any) {
      enqueueSnackbar(error?.message || 'Delete failed', { variant: 'error' });
    }
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    const selectedFiles = files as FileList;
    if (selectedFiles[0]) {
      await uploadNewsImage(selectedFiles[0] as File);
    }
    e.target.value = '';
  };

  const categoryOptions = [
    { _id: 'general', name: 'General' },
    { _id: 'tech', name: 'Tech' },
  ];

  const statusOptions = [
    { _id: 'active', name: 'Active' },
    { _id: 'inactive', name: 'Inactive' },
  ];

  return (
    <CustomModal>
      <Box className="header">
        <Typography>{isEdit ? t('pages/news:editNews', { defaultValue: 'Edit News' }) : t('pages/news:addNews', { defaultValue: 'Add News' })}</Typography>
        <Icon
          icon="ph:x-duotone"
          onClick={onClose}
          aria-label={t('shared/common:close', { defaultValue: 'Close' })}
        />
      </Box>
      <form className="content__bx" autoComplete="on" onSubmit={handleSubmit}>
        <TextField
          type="text"
          label={t('pages/news:newsTitle', { defaultValue: 'Title' })}
          name="title"
          value={values.title}
          placeholder={t('pages/news:enterNewsTitle', { defaultValue: 'Enter news title' })}
          error={touched.title && Boolean(errors.title)}
          helperText={touched.title && errors.title}
          onBlur={handleBlur}
          onChange={handleChange}
          required
          fullWidth
        />

        {/* Cover Image Upload */}
        <Box className="mb-4">
          <Typography className="mb-2">{t('pages/news:coverImage', { defaultValue: 'Cover Image' })}</Typography>
          {values.image?.url ? (
            <Box className="relative">
              <img src={values.image.url} alt="Cover" className="w-full h-48 object-cover rounded" />
              <Button
                type="button"
                variant="outlined"
                color="error"
                size="small"
                onClick={deleteNewsImage}
                className="mt-2"
              >
                {t('pages/news:deleteImage', { defaultValue: 'Delete Image' })}
              </Button>
            </Box>
          ) : (
            <Box>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleImageChange}
                style={{ display: 'none' }}
                id="news-image-upload"
              />
              <label htmlFor="news-image-upload">
                <Button
                  type="button"
                  variant="outlined"
                  component="span"
                  disabled={uploading}
                  fullWidth
                >
                  {uploading ? 'Uploading...' : t('pages/news:uploadImage', { defaultValue: 'Upload Image' })}
                </Button>
              </label>
              {uploading && (
                <LinearProgress variant="determinate" value={progress} className="mt-2" />
              )}
            </Box>
          )}
        </Box>

        <TextField
          type="text"
          label={t('pages/news:excerpt', { defaultValue: 'Excerpt' })}
          name="excerpt"
          value={values.excerpt}
          placeholder={t('pages/news:enterNewsExcerpt', { defaultValue: 'Enter news excerpt' })}
          error={touched.excerpt && Boolean(errors.excerpt)}
          helperText={touched.excerpt && errors.excerpt}
          onBlur={handleBlur}
          onChange={handleChange}
          multiline
          rows={2}
          fullWidth
        />

        <TextField
          type="text"
          label={t('pages/news:content', { defaultValue: 'Content' })}
          name="content"
          value={values.content}
          placeholder={t('pages/news:enterNewsContent', { defaultValue: 'Enter news content' })}
          error={touched.content && Boolean(errors.content)}
          helperText={touched.content && errors.content}
          onBlur={handleBlur}
          onChange={handleChange}
          multiline
          rows={6}
          required
          fullWidth
        />

        <DropDown
          options={categoryOptions}
          value={values.category}
          onChange={(e) => setFieldValue('category', e.target.value)}
          label={t('pages/news:category', { defaultValue: 'Category' })}
        />

        <TextField
          type="text"
          label={t('pages/news:author', { defaultValue: 'Author' })}
          name="author"
          value={values.author}
          placeholder={t('pages/news:enterAuthorName', { defaultValue: 'Enter author name' })}
          error={touched.author && Boolean(errors.author)}
          helperText={touched.author && errors.author}
          onBlur={handleBlur}
          onChange={handleChange}
          fullWidth
        />

        <DropDown
          options={statusOptions}
          value={values.status}
          onChange={(e) => setFieldValue('status', e.target.value)}
          label={t('pages/news:status', { defaultValue: 'Status' })}
        />

        <Box className="flex justify-end gap-2 mt-4">
          <Button type="button" variant="outlined" onClick={onClose}>
            {t('shared/common:cancel', { defaultValue: 'Cancel' })}
          </Button>
          <Button type="submit" variant="contained">
            {isEdit ? t('shared/common:update', { defaultValue: 'Update' }) : t('shared/common:create', { defaultValue: 'Create' })}
          </Button>
        </Box>
      </form>
    </CustomModal>
  );
};

export default AddNewsModal;

