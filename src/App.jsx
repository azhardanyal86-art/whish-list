import { useState, useEffect } from 'react'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle] = useState('')
  const [userName, setUserName] = useState('Daniyal Azhar')
  const [userBio, setUserBio] = useState('Dream big, wish bigger ✨')
  const [isEditing, setIsEditing] = useState(false)

  const [lists, setLists] = useState([
    { id: 1, title: 'Birthday Wishlist', items: '12 Items', total: '$45,200', contributors: '5 contributors', tag: 'ACTIVE', color: '#FFD700' },
    { id: 2, title: 'Honeymoon Trip', items: '5 Items', total: '$5,500', contributors: '2 contributors', tag: 'ACTIVE', color: '#D8B4FE' },
    { id: 3, title: 'Home Setup', items: '8 Items', total: '$12,000', contributors: '3 contributors', tag: 'DRAFT', color: '#93C5FD' },
  ])
useEffect(() => {
  fetch('http://localhost:3000/api/wishlists')
    .then(res => res.json())
    .then(data => {
      if(data.length > 0) setLists(data)
    })
}, [])
  const products = [
    { id: 1, name: 'iPhone 17 Pro Max', price: '$1,199', shop: 'Apple Store', rating: '4.9' },
    { id: 2, name: 'Patek Philippe Nautilus', price: '$45,000', shop: 'Luxury Watches', rating: '5.0' },
    { id: 3, name: 'Sony WH-1000XM5', price: '$399', shop: 'Tech Zone', rating: '4.8' },
    { id: 4, name: 'PlayStation 5 Pro', price: '$699', shop: 'Game Store', rating: '4.9' },
  ]

  const addList = () => {
    if (!title) return
    setLists([...lists, { id: Date.now(), title: title, items: '0 Items', total: '$0', contributors: '0 contributors', tag: 'JUST CREATED', color: '#FFD700' }])
    setTitle('')
    setShowModal(false)
  }

  const navBtn = (tab, label) => (
    <button onClick={() => setActiveTab(tab)} style={{ padding: '9px 16px', borderRadius: '20px', border: '1px solid #ddd', cursor: 'pointer', background: activeTab === tab ? 'black' : 'white', color: activeTab === tab ? 'white' : 'black', fontWeight: '600' }}>{label}</button>
  )

  return (
    <div style={{ background: '#F5F3EF', minHeight: '100vh', fontFamily: 'Arial', padding: '15px' }}>
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'white', padding: '12px 18px', borderRadius: '18px' }}>
        <h2 style={{ margin: 0 }}>🎁 <span style={{ color: '#F59E0B' }}>Which</span>List</h2>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {navBtn('home', '🏠 Dashboard')}
          {navBtn('marketplace', '🛍️ Marketplace')}
          {navBtn('profile', '👤 Profile')}
        </div>
      </div>

      {/* ============ HOME / DASHBOARD ============ */}
      {activeTab === 'home' && (
        <div>
          <div style={{ margin: '20px 0' }}>
            <h1 style={{ margin: 0 }}>Good evening, Daniyal 👋</h1>
            <p style={{ color: 'gray' }}>Here's what's happening with your wishlists today.</p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ background: 'white', padding: '18px', borderRadius: '18px', flex: 1, minWidth: '130px' }}><p style={{ color: 'gray', margin: 0 }}>Total Wishlists</p><h2>{lists.length}</h2></div>
            <div style={{ background: 'white', padding: '18px', borderRadius: '18px', flex: 1, minWidth: '130px' }}><p style={{ color: 'gray', margin: 0 }}>Total Items</p><h2>25</h2></div>
            <div style={{ background: 'white', padding: '18px', borderRadius: '18px', flex: 1, minWidth: '130px' }}><p style={{ color: 'gray', margin: 0 }}>Total Value</p><h2>$62,700</h2></div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '25px' }}>
            <h3>My Wishlists</h3>
            <button onClick={() => setShowModal(true)} style={{ background: 'black', color: 'white', padding: '10px 18px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>+ New Wishlist</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px', marginTop: '10px' }}>
            {lists.map((list) => (
              <div key={list.id} style={{ background: 'white', padding: '18px', borderRadius: '18px' }}>
                <span style={{ background: list.color, padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>{list.tag}</span>
                <h3 style={{ margin: '12px 0 5px' }}>{list.title}</h3>
                <p style={{ color: 'gray', margin: 0 }}>{list.items} • {list.total}</p>
                <p style={{ color: 'gray', fontSize: '13px' }}>{list.contributors}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============ MARKETPLACE ============ */}
      {activeTab === 'marketplace' && (
        <div>
          <h1>Marketplace 🛍️</h1>
          <p style={{ color: 'gray' }}>Explore what your friends are wishing for</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '15px' }}>
            {products.map((p) => (
              <div key={p.id} style={{ background: 'white', padding: '18px', borderRadius: '18px', textAlign: 'center' }}>
                <div style={{ fontSize: '45px' }}>🎁</div>
                <h3 style={{ margin: '10px 0 5px' }}>{p.name}</h3>
                <p style={{ color: 'gray', margin: 0 }}>{p.shop} • ⭐ {p.rating}</p>
                <h3 style={{ color: '#F59E0B' }}>{p.price}</h3>
                <button style={{ background: 'black', color: 'white', padding: '8px 18px', borderRadius: '20px', border: 'none', cursor: 'pointer' }}>Add to Wishlist</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============ PROFILE ============ */}
      {activeTab === 'profile' && (
        <div style={{ maxWidth: '600px', margin: '20px auto' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '22px', textAlign: 'center' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#FFD700', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px', margin: '0 auto' }}>👤</div>

            {isEditing ? (
              <div style={{ marginTop: '15px' }}>
                <input value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Your Name" style={{ width: '90%', padding: '10px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '10px' }} />
                <input value={userBio} onChange={(e) => setUserBio(e.target.value)} placeholder="Bio" style={{ width: '90%', padding: '10px', borderRadius: '10px', border: '1px solid #ddd' }} />
                <br />
                <button onClick={() => setIsEditing(false)} style={{ background: 'black', color: 'white', padding: '10px 25px', borderRadius: '20px', border: 'none', marginTop: '15px', cursor: 'pointer' }}>Save Profile ✅</button>
              </div>
            ) : (
              <div>
                <h2 style={{ margin: '12px 0 5px' }}>{userName}</h2>
                <p style={{ color: 'gray', margin: 0 }}>@kashmirimunda7821</p>
                <p>{userBio}</p>
                <button onClick={() => setIsEditing(true)} style={{ background: 'black', color: 'white', padding: '10px 25px', borderRadius: '20px', border: 'none', cursor: 'pointer' }}>Edit Profile ✏️</button>
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px', marginTop: '25px' }}>
              <div style={{ background: '#FFF7ED', padding: '15px', borderRadius: '15px', flex: 1 }}><h3 style={{ margin: 0 }}>{lists.length}</h3><p style={{ margin: 0, color: 'gray', fontSize: '13px' }}>Wishlists</p></div>
              <div style={{ background: '#FFF7ED', padding: '15px', borderRadius: '15px', flex: 1 }}><h3 style={{ margin: 0 }}>25</h3><p style={{ margin: 0, color: 'gray', fontSize: '13px' }}>Items</p></div>
              <div style={{ background: '#FFF7ED', padding: '15px', borderRadius: '15px', flex: 1 }}><h3 style={{ margin: 0 }}>10</h3><p style={{ margin: 0, color: 'gray', fontSize: '13px' }}>Friends</p></div>
            </div>
          </div>

          <div style={{ background: 'white', padding: '20px', borderRadius: '22px', marginTop: '15px' }}>
            <h3 style={{ marginTop: 0 }}>⚙️ Settings</h3>
            <p>🔔 Notifications: ON</p>
            <p>🔒 Privacy: Public</p>
            <p>🌙 Dark Mode: OFF</p>
            <button style={{ background: '#FEE2E2', color: '#DC2626', padding: '10px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}>Log Out</button>
          </div>
        </div>
      )}

      {/* ============ MODAL ============ */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '15px' }}>
          <div style={{ background: 'white', padding: '25px', borderRadius: '20px', width: '100%', maxWidth: '400px' }}>
            <h3>Create New Wishlist</h3>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Birthday 2026..." style={{ width: '93%', padding: '12px', borderRadius: '10px', border: '1px solid #ddd' }} />
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button onClick={addList} style={{ background: 'black', color: 'white', padding: '10px 20px', borderRadius: '20px', border: 'none', flex: 1, cursor: 'pointer' }}>Create</button>
              <button onClick={() => setShowModal(false)} style={{ background: '#eee', padding: '10px 20px', borderRadius: '20px', border: 'none', flex: 1, cursor: 'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}