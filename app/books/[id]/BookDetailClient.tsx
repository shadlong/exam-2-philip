'use client';

import React, { useState } from 'react';
import { Button, Modal, Form, Input, Card, Row, Col, Image, message } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';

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

interface BookDetailClientProps {
  initialBook: Book;
}

const BookDetailClient: React.FC<BookDetailClientProps> = ({ initialBook }) => {
  const [book, setBook] = useState<Book>(initialBook);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [form] = Form.useForm();
  const router = useRouter();

  const handleEdit = () => {
    setEditModalVisible(true);
    form.setFieldsValue(book);
  };

  const handleEditSubmit = (values: any) => {
    // Simulate edit (since it's dummy API, just update local state)
    setBook({ ...book, ...values });
    setEditModalVisible(false);
    message.success('Book updated successfully');
  };

  const handleDelete = () => {
    // Simulate delete (local simulation only)
    message.success('Book deleted successfully (simulated)');
    router.push('/books');
  };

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
        open={editModalVisible}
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

export default BookDetailClient;
