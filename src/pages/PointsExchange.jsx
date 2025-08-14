import { Card, Table, Button, Space, Typography } from 'antd'

const { Title } = Typography

function PointsExchange() {
  const columns = [
    { title: '兑换项', dataIndex: 'item', key: 'item' },
    { title: '所需积分', dataIndex: 'points', key: 'points' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link">编辑</Button>
          <Button type="link" danger>
            删除
          </Button>
        </Space>
      ),
    },
  ]

  const dataSource = []

  return (
    <Card>
      <Title level={4}>积分兑换</Title>
      <Button type="primary" style={{ marginBottom: 12 }}>
        新增兑换项
      </Button>
      <Table rowKey="id" columns={columns} dataSource={dataSource} pagination={false} />
    </Card>
  )
}

export default PointsExchange

