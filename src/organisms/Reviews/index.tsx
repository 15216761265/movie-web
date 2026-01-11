import React from 'react';
import { Review } from '@/services/types';
import { Avatar, List, Rate, Typography } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { format } from 'date-fns';

interface ReviewsProps {
  reviews: Review[];
}

const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
  const reviewsToShow = reviews.slice(0, 5);

  if (reviewsToShow.length === 0) {
    return null; // Don't render the section if there are no reviews
  }

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4">用户评论</h2>
      <List
        className="comment-list"
        itemLayout="horizontal"
        dataSource={reviewsToShow}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              avatar={
                <Avatar
                  src={item.author_details.avatar_path ? `${process.env.UMI_APP_TMDB_IMAGE_BASE_URL}/w45${item.author_details.avatar_path}` : undefined}
                  icon={<UserOutlined />}
                  alt={item.author}
                />
              }
              title={<a>{item.author}</a>}
              description={
                <div>
                  {item.author_details.rating && (
                    <Rate disabled defaultValue={item.author_details.rating / 2} count={5} allowHalf style={{ fontSize: 14 }} className="mb-1" />
                  )}
                  <Typography.Paragraph
                    ellipsis={{ rows: 4, expandable: true, symbol: 'more' }}
                    className="text-gray-700"
                  >
                    {item.content}
                  </Typography.Paragraph>
                  <Typography.Text type="secondary">
                    {format(new Date(item.created_at), 'yyyy-MM-dd')}
                  </Typography.Text>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </div>
  );
};

export default Reviews;
