'use client';

import Link from 'next/link';
import { Button, Card } from 'antd';
import { BookOutlined, DashboardOutlined } from '@ant-design/icons';

export default function Home() {
  return (
    <div style={{ padding: '24px', textAlign: 'center' }}>
      <h1>Welcome to the Book Management App</h1>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '48px' }}>
        <Card style={{ width: 300 }}>
          <BookOutlined style={{ fontSize: '48px', color: '#1890ff' }} />
          <h2>Books</h2>
          <p>View and manage the list of books</p>
          <Link href="/books">
            <Button type="primary">Go to Books</Button>
          </Link>
        </Card>
        <Card style={{ width: 300 }}>
          <DashboardOutlined style={{ fontSize: '48px', color: '#52c41a' }} />
          <h2>Dashboard</h2>
          <p>View statistics and insights</p>
          <Link href="/dashboard">
            <Button type="primary">Go to Dashboard</Button>
          </Link>
        </Card>
      </div>
    </div>
  );
}
