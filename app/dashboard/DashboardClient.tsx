'use client';

import React, { useState, useEffect } from 'react';
import { Card, List, Skeleton, message } from 'antd';
import { useAppContext } from '../context/AppContext';

interface Book {
  id: number;
  title: string;
  price: number;
  brand: string;
  category: string;
  thumbnail: string;
}

interface Category {
  slug: string;
  name: string;
  url: string;
}

interface DashboardClientProps {
  totalBooks: number;
  categories: Category[];
}

const DashboardClient: React.FC<DashboardClientProps> = ({ totalBooks, categories }) => {
  const [randomBook, setRandomBook] = useState<Book | null>(null);
  const [loadingRandomBook, setLoadingRandomBook] = useState(true);
  const { theme } = useAppContext();

  useEffect(() => {
    fetchRandomBook();
  }, []);

  const fetchRandomBook = async () => {
    try {
      const randomId = Math.floor(Math.random() * 100) + 1; // Assuming IDs from 1 to 100
      const response = await fetch(`https://dummyjson.com/products/${randomId}`);
      const data: Book = await response.json();
      setRandomBook(data);
    } catch (error) {
      console.error('Error fetching random book:', error);
      message.error('Failed to fetch random book');
    } finally {
      setLoadingRandomBook(false);
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>Dashboard</h1>
      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
        <Card title="Total Books (SSR)" style={{ width: 300 }}>
          <p>{totalBooks}</p>
        </Card>
        <Card title="Categories List (SSG)" style={{ width: 300 }}>
          <List
            size="small"
            dataSource={categories}
            renderItem={(item) => <List.Item>{item.name}</List.Item>}
          />
        </Card>
        <Card title="Random Book of the Day (Client-side)" style={{ width: 300 }}>
          {loadingRandomBook ? (
            <Skeleton active />
          ) : randomBook ? (
            <div>
              <img src={randomBook.thumbnail} alt={randomBook.title} style={{ width: '100%' }} />
              <p><strong>{randomBook.title}</strong></p>
              <p>${randomBook.price}</p>
            </div>
          ) : (
            <p>No book available</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default DashboardClient;
