// Admin -> Settings (super admin only): who may use the admin panel and the estimate page, and what each
// person may do. Saved in the backend (routes/adminUserRoutes.js); the backend checks it on every change.
import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  Alert, Button, Card, Checkbox, Col, Empty, Input, Modal, Popconfirm, Row, Space, Spin, Switch, Table, Tag, Tooltip, message,
} from 'antd';
import { CrownFilled, DeleteOutlined, EditOutlined, ImportOutlined, PlusOutlined, ReloadOutlined, SearchOutlined, UserAddOutlined } from '@ant-design/icons';
import { ADMIN_EMAILS, ESTIMATE_EMAILS, PERMISSION_INFO, PANEL_PERMISSIONS, ROLE_PRESETS } from '../../config/admins';

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i;
const label = Object.fromEntries(PERMISSION_INFO.map((p) => [p.key, p.label]));
const color = { estimate: 'red', images: 'blue', sections: 'purple', blogs: 'gold', designs: 'cyan', leads: 'green' };
const when = (d) => (d ? new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '–');

export default function Settings({ apiBase, me }) {
  const [data, setData] = useState(null); // { users, superAdmins, configured }
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null); // { isNew, email, name, note, permissions, active }
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    axios.get(`${apiBase}/api/admin/users`, { params: { t: Date.now() } })
      .then((r) => setData(r.data))
      .catch((e) => message.error(e.response?.data?.error || 'Could not load the team. The server may be waking up, try Refresh in a minute.'))
      .finally(() => setLoading(false));
  };
  useEffect(load, [apiBase]); // eslint-disable-line react-hooks/exhaustive-deps

  const users = useMemo(() => (data?.users || []).filter((u) => !search || `${u.email} ${u.name} ${u.note}`.toLowerCase().includes(search.toLowerCase())), [data, search]);

  const save = async () => {
    const email = (editing.email || '').trim().toLowerCase();
    if (!EMAIL.test(email)) { message.error('Please enter a valid email'); return; }
    if ((data?.superAdmins || []).includes(email)) { message.error('This is a super admin: they always have every permission.'); return; }
    if (editing.isNew && (data?.users || []).some((u) => u.email === email)) { message.error('This person is already in the list. Use Edit.'); return; }
    setSaving(true);
    try {
      await axios.put(`${apiBase}/api/admin/users/${encodeURIComponent(email)}`, {
        name: editing.name, note: editing.note, permissions: editing.permissions, active: editing.active,
      });
      message.success(`Saved ${email}`);
      setEditing(null);
      load();
    } catch (e) {
      message.error(e.response?.data?.error || 'Save failed');
    } finally { setSaving(false); }
  };

  const quickToggle = async (u, patch) => {
    try {
      await axios.put(`${apiBase}/api/admin/users/${encodeURIComponent(u.email)}`, { name: u.name, note: u.note, permissions: u.permissions, active: u.active, ...patch });
      load();
    } catch (e) { message.error(e.response?.data?.error || 'Save failed'); }
  };

  const remove = async (u) => {
    try {
      await axios.delete(`${apiBase}/api/admin/users/${encodeURIComponent(u.email)}`);
      message.success(`Removed ${u.email}`);
      load();
    } catch (e) { message.error(e.response?.data?.error || 'Delete failed'); }
  };

  // bring in the old hard-coded lists (admin panel + estimate page)
  const importOld = async () => {
    const map = new Map();
    ADMIN_EMAILS.forEach((e) => map.set(e, [...PANEL_PERMISSIONS]));
    ESTIMATE_EMAILS.forEach((e) => map.set(e, [...(map.get(e) || []), 'estimate']));
    (data?.oldAdmins || []).forEach((e) => map.set(e, [...new Set([...(map.get(e) || []), ...PANEL_PERMISSIONS])]));
    const list = [...map.entries()].map(([email, permissions]) => ({ email, permissions }));
    try {
      const r = await axios.post(`${apiBase}/api/admin/users/import`, { users: list });
      message.success(`Imported ${r.data.count} people. Now switch off what each person should not use.`);
      load();
    } catch (e) { message.error(e.response?.data?.error || 'Import failed'); }
  };

  const columns = [
    {
      title: 'Team member',
      render: (_, u) => (
        <div>
          <div style={{ fontWeight: 600 }}>{u.name || u.email.split('@')[0]}</div>
          <div style={{ fontSize: 12, color: '#666' }}>{u.email}</div>
          {u.note && <div style={{ fontSize: 11, color: '#999' }}>{u.note}</div>}
        </div>
      ),
    },
    {
      title: 'Can use',
      render: (_, u) => (u.permissions?.length
        ? <Space size={[4, 4]} wrap>{PERMISSION_INFO.filter((p) => u.permissions.includes(p.key)).map((p) => <Tag key={p.key} color={color[p.key]}>{p.label}</Tag>)}</Space>
        : <Tag>Nothing</Tag>),
    },
    {
      title: 'Estimate',
      width: 90,
      render: (_, u) => <Switch size="small" checked={u.permissions?.includes('estimate')} onChange={(v) => quickToggle(u, { permissions: v ? [...u.permissions, 'estimate'] : u.permissions.filter((p) => p !== 'estimate') })} />,
    },
    {
      title: 'Active',
      width: 80,
      render: (_, u) => <Tooltip title="Switch off to block this person at once, without deleting"><Switch size="small" checked={u.active !== false} onChange={(v) => quickToggle(u, { active: v })} /></Tooltip>,
    },
    { title: 'Last seen', width: 150, render: (_, u) => <span style={{ fontSize: 12, color: '#666' }}>{when(u.lastSeenAt)}</span> },
    {
      title: '',
      width: 100,
      render: (_, u) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => setEditing({ ...u, isNew: false })} />
          <Popconfirm title={`Remove ${u.email}?`} description="They lose all access at once." okText="Remove" okButtonProps={{ danger: true }} onConfirm={() => remove(u)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        message="Team & permissions"
        description={(
          <span>
            Decide who can open the <b>admin panel</b> and the <b>estimate page</b>, and what each person can do there.
            Changes work within a minute; the server checks every action, so a person cannot get around it.
            Only super admins see this page.
          </span>
        )}
      />

      {data && !data.configured && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          message="Not set up yet: the old lists in the website code are still used."
          description={(
            <span>
              Press <b>Import current lists</b> to bring in everyone who has access today (admin panel + estimate page),
              then switch off what each person should not use. <b>From the moment the first person is saved here, only this list counts.</b>
            </span>
          )}
          action={<Button type="primary" icon={<ImportOutlined />} onClick={importOld}>Import current lists</Button>}
        />
      )}

      <Card size="small" style={{ marginBottom: 16 }} title={<span><CrownFilled style={{ color: '#FFB800' }} /> Super admins</span>}>
        <Space wrap>
          {(data?.superAdmins || []).map((e) => <Tag key={e} color="gold">{e}{me?.email === e ? ' (you)' : ''}</Tag>)}
        </Space>
        <div style={{ fontSize: 12, color: '#888', marginTop: 6 }}>Super admins can do everything, including this page. To change them: Render → backend → Environment → SUPER_ADMINS.</div>
      </Card>

      <Space wrap style={{ marginBottom: 12 }}>
        <Button type="primary" icon={<UserAddOutlined />} onClick={() => setEditing({ isNew: true, email: '', name: '', note: '', permissions: ['estimate'], active: true })}>Add team member</Button>
        <Input allowClear prefix={<SearchOutlined />} placeholder="Search name or email" value={search} onChange={(e) => setSearch(e.target.value)} style={{ width: 260 }} />
        <Button icon={<ReloadOutlined />} onClick={load}>Refresh</Button>
        {data?.configured && <Button icon={<ImportOutlined />} onClick={importOld}>Import old lists again</Button>}
        <Tag>{data?.users?.length || 0} people</Tag>
      </Space>

      {loading && !data ? <div style={{ textAlign: 'center', padding: 40 }}><Spin /></div> : (
        <Table rowKey="email" columns={columns} dataSource={users} pagination={false} scroll={{ x: 820 }} locale={{ emptyText: <Empty description="Nobody yet. Import the current lists or add a team member." /> }} />
      )}

      <Card size="small" style={{ marginTop: 16 }} title="What each permission allows">
        <Row gutter={[12, 8]}>
          {PERMISSION_INFO.map((p) => (
            <Col key={p.key} xs={24} md={12}><Tag color={color[p.key]}>{p.label}</Tag> <span style={{ fontSize: 13, color: '#555' }}>{p.text}</span></Col>
          ))}
        </Row>
      </Card>

      <Modal
        open={!!editing}
        title={editing?.isNew ? 'Add team member' : `Edit ${editing?.email}`}
        onCancel={() => setEditing(null)}
        onOk={save}
        okText="Save"
        confirmLoading={saving}
        destroyOnHidden
        width={640}
      >
        {editing && (
          <>
            <Row gutter={12}>
              <Col xs={24} md={12}>
                <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>Google email (they log in with this)</div>
                <Input value={editing.email} disabled={!editing.isNew} placeholder="name@urbaneliving.in" onChange={(e) => setEditing((x) => ({ ...x, email: e.target.value }))} />
              </Col>
              <Col xs={24} md={12}>
                <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>Name</div>
                <Input value={editing.name} maxLength={80} placeholder="e.g. Vibhooti Mishra (VP Sales)" onChange={(e) => setEditing((x) => ({ ...x, name: e.target.value }))} />
              </Col>
            </Row>
            <div style={{ fontSize: 12, color: '#666', margin: '14px 0 6px' }}>Quick role</div>
            <Space wrap>
              {ROLE_PRESETS.map((r) => (
                <Button key={r.key} size="small" icon={<PlusOutlined />} onClick={() => setEditing((x) => ({ ...x, permissions: [...r.permissions] }))}>{r.label}</Button>
              ))}
            </Space>
            <div style={{ fontSize: 12, color: '#666', margin: '14px 0 6px' }}>Can use</div>
            <Checkbox.Group style={{ width: '100%' }} value={editing.permissions} onChange={(v) => setEditing((x) => ({ ...x, permissions: v }))}>
              <Row gutter={[8, 8]}>
                {PERMISSION_INFO.map((p) => (
                  <Col key={p.key} xs={24} md={12}>
                    <Checkbox value={p.key}><b>{p.label}</b><div style={{ fontSize: 12, color: '#888' }}>{p.text}</div></Checkbox>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
            <Row gutter={12} style={{ marginTop: 14 }} align="middle">
              <Col xs={24} md={16}>
                <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>Note (optional)</div>
                <Input value={editing.note} maxLength={200} placeholder="e.g. Design team, joined Dec 2026" onChange={(e) => setEditing((x) => ({ ...x, note: e.target.value }))} />
              </Col>
              <Col xs={24} md={8}>
                <div style={{ fontSize: 12, color: '#666', marginBottom: 4 }}>Active</div>
                <Switch checked={editing.active !== false} onChange={(v) => setEditing((x) => ({ ...x, active: v }))} />
              </Col>
            </Row>
            {editing.permissions?.length === 1 && editing.permissions[0] === 'estimate' && (
              <div style={{ fontSize: 12, color: '#888', marginTop: 10 }}>This person can open only the estimate page, not the admin panel.</div>
            )}
            {editing.permissions?.includes('leads') && (
              <div style={{ fontSize: 12, color: '#b45309', marginTop: 10 }}>Leads include customers&apos; phone numbers and addresses: allow only people who need them.</div>
            )}
          </>
        )}
      </Modal>
    </div>
  );
}
