'use client';

import React, { useState, useEffect } from 'react';
import { Table, Input, Select, Button, Layout, Menu } from 'antd';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../context/AppContext';

const { Header, Sider, Content } = Layout;
const { Option } = Select;

interface Book {
  id: number;
  title: string;
  price: number;
  brand: string;
  category: string;
}

interface Category {
  slug: string;
  name: string;
  url: string;
}

interface BooksClientProps {
  initialBooks: Book[];
  categories: Category[];
}

const BooksClient: React.FC<BooksClientProps> = ({ initialBooks, categories }) => {
  const [books, setBooks] = useState<Book[]>(initialBooks);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>(initialBooks);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const router = useRouter();
  const { theme, selectedCategory: globalSelectedCategory, setSelectedCategory: setGlobalSelectedCategory } = useAppContext();

  useEffect(() => {
    let filtered = books;
    if (searchText) {
      filtered = filtered.filter(book => book.title.toLowerCase().includes(searchText.toLowerCase()));
    }
    if (selectedCategory) {
      filtered = filtered.filter(book => book.category === selectedCategory);
    }
    setFilteredBooks(filtered);
  }, [books, searchText, selectedCategory]);

  useEffect(() => {
    if (globalSelectedCategory) {
      setSelectedCategory(globalSelectedCategory);
    }
  }, [globalSelectedCategory]);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setGlobalSelectedCategory(value);
  };

  const menuItems = [
    {
      key: 'books',
      label: 'Books',
    },
    {
      key: 'dashboard',
      label: 'Dashboard',
      onClick: () => router.push('/dashboard'),
    },
  ];

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `$${price}`,
    },
    {
      title: 'Brand',
      dataIndex: 'brand',
      key: 'brand',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: Book) => (
        <Button
          icon={<EyeOutlined />}
          onClick={() => router.push(`/books/${record.id}`)}
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider theme={theme === 'dark' ? 'dark' : 'light'}>
        <Menu
          theme={theme === 'dark' ? 'dark' : 'light'}
          mode="inline"
          items={menuItems}
        />
      </Sider>
      <Layout>
        <Header style={{ background: '#fff', padding: '0 16px' }}>
          <Input
            placeholder="Search by title"
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 200, marginRight: 16 }}
          />
          <Select
            placeholder="Filter by category"
            value={selectedCategory}
            onChange={handleCategoryChange}
            style={{ width: 200 }}
            allowClear
          >
            {categories.map(category => (
              <Option key={category.slug} value={category.slug}>{category.name}</Option>
            ))}
          </Select>
        </Header>
        <Content style={{ margin: '24px 16px 0' }}>
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>
            <Table
              columns={columns}
              dataSource={filteredBooks}
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default BooksClient;
