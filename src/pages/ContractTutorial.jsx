import { Card, Table, Button, Space, Typography } from 'antd'

const { Title } = Typography

function ContractTutorial() {
  const columns = [
    { title: '标题', dataIndex: 'title', key: 'title' },
    { title: '更新时间', dataIndex: 'updatedAt', key: 'updatedAt' },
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
      <Title level={4}>合约教学</Title>
      <Button type="primary" style={{ marginBottom: 12 }}>
        新建文章
      </Button>
      <Table rowKey="id" columns={columns} dataSource={dataSource} pagination={false} />
    </Card>
  )
}

export default ContractTutorial

