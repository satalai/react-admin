import { Layout, Menu, theme } from 'antd'
import {
  ReadOutlined,
  SwapOutlined,
  BulbOutlined,
  GiftOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useMemo } from 'react'

const { Header, Sider, Content, Footer } = Layout

function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  const items = useMemo(
    () => [
      { key: '/contract-tutorial', icon: <ReadOutlined />, label: '合约教学' },
      { key: '/points-exchange', icon: <SwapOutlined />, label: '积分兑换' },
      { key: '/newbie-guide', icon: <BulbOutlined />, label: '新人知识' },
      { key: '/airdrop', icon: <GiftOutlined />, label: '空投活动' },
      { key: '/user-profile', icon: <UserOutlined />, label: '用户管理' },
    ],
    [],
  )

  const selectedKeys = useMemo(() => {
    const match = items.find((i) => location.pathname.startsWith(i.key))
    return match ? [match.key] : []
  }, [location.pathname, items])

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        theme="dark"
        width={240}
        breakpoint="lg"
        collapsedWidth={64}
        style={{ background: '#0f2940' }}
      >
        <div
          style={{
            height: 48,
            margin: 16,
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 700,
          }}
        >
          游领后台
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={items}
          selectedKeys={selectedKeys}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: '0 16px',
            background: colorBgContainer,
            borderBottom: '1px solid rgba(5, 5, 5, 0.06)',
          }}
        >
          {/* 预留头部右侧区域：用户信息/语言切换等 */}
        </Header>
        <Content style={{ margin: 16 }}>
          <div
            style={{
              padding: 16,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          游领后台管理 ©{new Date().getFullYear()}
        </Footer>
      </Layout>
    </Layout>
  )
}

export default AdminLayout

