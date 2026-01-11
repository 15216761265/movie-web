import React, { useState } from 'react';
import { Image as AntImage, Modal } from 'antd';
import { Video, Image as MovieImage } from '@/services/types';
import { PlayCircleOutlined } from '@ant-design/icons';

interface MultimediaProps {
  videos: Video[];
  images: {
    backdrops: MovieImage[];
  };
}

const Multimedia: React.FC<MultimediaProps> = ({ videos, images }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const trailers = videos.filter(v => v.type === 'Trailer' && v.site === 'YouTube').slice(0, 3);
  const backdrops = images.backdrops.slice(0, 9);

  const showTrailer = (video: Video) => {
    setSelectedVideo(video);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedVideo(null);
  };

  const getYouTubeThumbnail = (key: string) => `https://img.youtube.com/vi/${key}/hqdefault.jpg`;

  return (
    <div className="mt-8">
      {trailers.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">预告片</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trailers.map(trailer => (
              <div key={trailer.id} className="relative cursor-pointer group" onClick={() => showTrailer(trailer)}>
                <img src={getYouTubeThumbnail(trailer.key)} alt={trailer.name} className="rounded-lg w-full" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircleOutlined className="text-white text-5xl" />
                </div>
                <p className="mt-2 text-center text-sm">{trailer.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {backdrops.length > 0 && (
        <div>
          <h2 className="text-xl font-bold mb-4">剧照</h2>
          <AntImage.PreviewGroup>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {backdrops.map((image, index) => (
                <AntImage
                  key={index}
                  src={`${process.env.UMI_APP_TMDB_IMAGE_BASE_URL}/w500${image.file_path}`}
                  className="rounded-lg object-cover w-full h-full"
                />
              ))}
            </div>
          </AntImage.PreviewGroup>
        </div>
      )}

      {selectedVideo && (
        <Modal
          title={selectedVideo.name}
          visible={isModalVisible}
          onCancel={handleCancel}
          footer={null}
          destroyOnClose
          width={800}
        >
          <iframe
            width="100%"
            height="450"
            src={`https://www.youtube.com/embed/${selectedVideo.key}`}
            title={selectedVideo.name}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </Modal>
      )}
    </div>
  );
};

export default Multimedia;
