'use client';

import React, { useState, useEffect } from 'react';
import { Button, Modal, Form, Input, Skeleton, Card, Row, Col, Image, message } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useRouter, useParams } from 'next/navigation';

interface Book {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

const BookDetailPage: React.FC = () => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [form] = Form.useForm();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  useEffect(() => {
    if (id) {
      fetchBook();
    }
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data: Book = await response.json();
      setBook(data);
      form.setFieldsValue(data);
    } catch (error) {
      console.error('Error fetching book:', error);
      message.error('Failed to fetch book details');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setEditModalVisible(true);
  };

  const handleEditSubmit = (values: any) => {
    // Simulate edit (since it's dummy API, just update local state)
    setBook({ ...book!, ...values });
    setEditModalVisible(false);
    message.success('Book updated successfully');
  };

  const handleDelete = () => {
    // Simulate delete (local simulation only)
    message.success('Book deleted successfully (simulated)');
    router.push('/books');
  };

  if (loading) {
    return (
      <div style={{ padding: '24px' }}>
        <Skeleton active />
        <Skeleton active />
        <Skeleton active />
      </div>
    );
  }

  if (!book) {
    return <div>Book not found</div>;
  }

  return (
    <div style={{ padding: '24px' }}>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => router.back()}
        style={{ marginBottom: '16px' }}
      >
        Back
      </Button>
      <Row gutter={16}>
        <Col span={8}>
          <Image src={book.thumbnail} alt={book.title} />
        </Col>
        <Col span={16}>
          <Card title={book.title}>
            <p><strong>Description:</strong> {book.description}</p>
            <p><strong>Price:</strong> ${book.price}</p>
            <p><strong>Discount:</strong> {book.discountPercentage}%</p>
            <p><strong>Category:</strong> {book.category}</p>
            <p><strong>Rating:</strong> {book.rating}</p>
            <p><strong>Stock:</strong> {book.stock}</p>
            <p><strong>Brand:</strong> {book.brand}</p>
            <div style={{ marginTop: '16px' }}>
              <Button
                type="primary"
                icon={<EditOutlined />}
                onClick={handleEdit}
                style={{ marginRight: '8px' }}
              >
                Edit Book
              </Button>
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={handleDelete}
              >
                Delete Book
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
      <Modal
        title="Edit Book"
        visible={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={handleEditSubmit}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea />
          </Form.Item>
          <Form.Item name="price" label="Price" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="brand" label="Brand">
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Category">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BookDetailPage;
