import { Card, Typography, Button } from 'antd'

const { Title, Paragraph } = Typography

function NewbieGuide() {
  return (
    <Card>
      <Title level={4}>新人知识</Title>
      <Paragraph>用于维护新人指南内容、FAQ 等。</Paragraph>
      <Button type="primary">新建内容</Button>
    </Card>
  )
}

export default NewbieGuide

