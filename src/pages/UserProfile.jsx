import {
  Card,
  Typography,
  Button,
  Table,
  Space,
  Modal,
  Form,
  Input,
  InputNumber,
  Switch,
  Select,
  message,
  Popconfirm,
} from 'antd'
import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'

const { Title } = Typography

// 用户类型选项
const USER_TYPE_OPTIONS = [
  { value: 'text', label: '普通用户' },
  { value: 'premium', label: '高级用户' },
  { value: 'admin', label: '管理员' },
  { value: 'vip', label: 'VIP用户' },
]

function UserProfile() {
  const [visible, setVisible] = useState(false)
  const [loading, setLoading] = useState(false)
  const [creating, setCreating] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [dataSource, setDataSource] = useState([])
  const [form] = Form.useForm()

  async function fetchUsers() {
    setLoading(true)
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('id', { ascending: false })
    setLoading(false)
    if (error) {
      message.error('获取用户列表失败')
      return
    }
    setDataSource(data || [])
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  async function handleCreate(values) {
    setCreating(true)
    const payload = {
      bg_uid: values.bg_uid || null,
      binance_uid: values.binance_uid || null,
      invite_code: values.invite_code || null,
      parent_invite_code: values.parent_invite_code || null,
      points: typeof values.points === 'number' ? values.points : 0,
      username: values.username || null,
      // 出于安全考虑，前端不直接存储明文密码；此处仅占位
      password_hash: null,
      nickname: values.nickname || null,
      is_verified: !!values.is_verified,
      user_type: values.user_type || 'text',
    }
    const { error } = await supabase.from('users').insert([payload])
    setCreating(false)
    if (error) {
      message.error('新建用户失败')
      return
    }
    message.success('新建用户成功')
    setVisible(false)
    form.resetFields()
    fetchUsers()
  }

  async function handleDelete(userId, username) {
    setDeleting(true)
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId)
    setDeleting(false)
    if (error) {
      message.error(`删除用户失败: ${error.message}`)
      return
    }
    message.success(`用户 ${username} 删除成功`)
    fetchUsers()
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id', width: 80 },
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '昵称', dataIndex: 'nickname', key: 'nickname' },
    {
      title: '用户类型',
      dataIndex: 'user_type',
      key: 'user_type',
      width: 120,
      render: (value) => {
        const option = USER_TYPE_OPTIONS.find(opt => opt.value === value)
        return option ? option.label : value || '普通用户'
      },
    },
    { title: '积分', dataIndex: 'points', key: 'points', width: 100 },
    {
      title: '已验证',
      dataIndex: 'is_verified',
      key: 'is_verified',
      width: 100,
      render: (v) => (v ? '是' : '否'),
    },
    { title: 'BG UID', dataIndex: 'bg_uid', key: 'bg_uid' },
    { title: 'Binance UID', dataIndex: 'binance_uid', key: 'binance_uid' },
    { title: '邀请码', dataIndex: 'invite_code', key: 'invite_code' },
    { title: '上级邀请码', dataIndex: 'parent_invite_code', key: 'parent_invite_code' },
    { title: '创建时间', dataIndex: 'created_at', key: 'created_at', width: 200 },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Popconfirm
          title="确认删除"
          description={`确定要删除用户 "${record.username}" 吗？此操作不可恢复。`}
          onConfirm={() => handleDelete(record.id, record.username)}
          okText="确认"
          cancelText="取消"
          okType="danger"
        >
          <Button 
            type="link" 
            danger 
            size="small"
            loading={deleting}
          >
            删除
          </Button>
        </Popconfirm>
      ),
    },
  ]

  return (
    <Card>
      <Space style={{ marginBottom: 12 }}>
        <Title level={4} style={{ margin: 0 }}>
          用户管理
        </Title>
        <Button type="primary" onClick={() => setVisible(true)}>
          新建用户
        </Button>
        <Button onClick={fetchUsers}>刷新</Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="新建用户"
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        confirmLoading={creating}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleCreate}>
          <Form.Item label="用户名" name="username" rules={[{ required: true, message: '请输入用户名' }]}>
            <Input placeholder="请输入用户名" />
          </Form.Item>
          <Form.Item label="昵称" name="nickname">
            <Input placeholder="请输入昵称" />
          </Form.Item>
          <Form.Item label="积分" name="points" initialValue={0}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="用户类型" name="user_type" initialValue="text">
            <Select placeholder="请选择用户类型" options={USER_TYPE_OPTIONS} />
          </Form.Item>
          <Form.Item label="已验证" name="is_verified" valuePropName="checked" initialValue={false}>
            <Switch />
          </Form.Item>
          <Form.Item label="BG UID" name="bg_uid">
            <Input placeholder="可选" />
          </Form.Item>
          <Form.Item label="Binance UID" name="binance_uid">
            <Input placeholder="可选" />
          </Form.Item>
          <Form.Item label="邀请码" name="invite_code">
            <Input placeholder="可选" />
          </Form.Item>
          <Form.Item label="上级邀请码" name="parent_invite_code">
            <Input placeholder="可选" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  )
}

export default UserProfile

