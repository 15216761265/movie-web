import { Credits, Crew } from '@/services/types';
import { UserOutlined } from '@ant-design/icons';
import { Avatar } from 'antd';
import React from 'react';

interface CastListProps {
  credits: Credits;
  director: Crew | null;
}

const CastList: React.FC<CastListProps> = ({ credits, director }) => {
  const mainCast = credits.cast.slice(0, 10);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4">演职人员</h2>
      {director && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold">导演</h3>
          <p>{director.name}</p>
        </div>
      )}

      <h3 className="text-lg font-semibold mb-4">主要演员</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {mainCast.map((member) => (
          <div key={member.id} className="text-center">
            <Avatar
              size={80}
              src={
                member.profile_path
                  ? `${process.env.TMDB_IMAGE_BASE_URL}/w185${member.profile_path}`
                  : undefined
              }
              icon={<UserOutlined />}
              alt={member.name}
            />
            <p className="font-semibold mt-2">{member.name}</p>
            <p className="text-sm text-gray-600">饰 {member.character}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CastList;
