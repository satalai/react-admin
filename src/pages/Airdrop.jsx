import { Card, Table, Button, Space, Typography, DatePicker, Modal, Form, Input, message } from 'antd'
import { useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'

const { Title } = Typography
const {RangePicker} = DatePicker
function Airdrop() {
  const [visible, setVisible] = useState(false)
  const [form] = Form.useForm()
  const [loading,setLoading] = useState(false)
  const [dataSource,setDataSource] = useState([])


  // 获取活动列表
  async function fetchData(){
    setLoading(true)
    const {data,error} =await supabase
    .from('airdrops')
    .select('*')
    .order('id',{ascending:false})
    setLoading(false)
    if(error){
      message.error('获取活动列表失败')
      return
    }
    setDataSource(data)
  }
useEffect(()=>{
  fetchData()
},[])

  const columns = [
    { title: '活动名称', dataIndex: 'name', key: 'name' },
    { title: '时间范围', render:(_,r)=>`${r.start_time} - ${r.end_time}`},
    { title: '参与人数', dataIndex: 'participants', key: 'participants' },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="link">编辑</Button>
          <Button type="link" danger>
            结束
          </Button>
        </Space>
      ),
    },
  ]

  // 新建活动
  async function handleCreate(values){
  const [start,end] = values.time
  const {error} = await supabase
  .from('airdrops')
  .insert([{
    name:values.name,
    start_time:start.format('YYYY-MM-DD'),
    end_time:end.format('YYYY-MM-DD'),
    participants:0,
  }])
  if(error){
    message.error('新建活动失败')
    
  }
  message.success('新建活动成功')
  setVisible(false)
  form.resetFields()
  fetchData()
  }
  return (
    <Card>
      <Title level={4}>空投活动</Title>
      <Button type="primary" style={{ marginBottom: 12 }} onClick={()=>setVisible(true)}>
        新建活动
      </Button>
      <Table rowKey="id" columns={columns} dataSource={dataSource} pagination={false} loading={loading} />
      {/* 新建活动弹窗 */}
      <Modal
        title="新建活动"
        open={visible}
        onCancel={() => setVisible(false)}
        onOk={()=>form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleCreate}>
            <Form.Item
                label="活动名称"
                name="name"
                rules={[{required:true,message:'请输入活动名称'}]}
            >
                <Input placeholder="请输入活动名称"/>
            </Form.Item>
            <Form.Item
            label="活动时间"
            name="time"
            rules={[{required:true,message:'请选择时间范围'}]}
            >
                <RangePicker/>
            </Form.Item>
        </Form>
      </Modal>
    </Card>
  )
}

export default Airdrop

