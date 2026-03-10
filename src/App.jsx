import { useState } from 'react'
import './App.css'

function App() {
  const [showDetails, setShowDetails] = useState(false)
  const [activeTab, setActiveTab] = useState('about')

  const skills = [
    'Хиймэл оюун ухаан ба машин сургалт',
    'Квантын тооцоолол',
    'Кибер аюулгүй байдал',
    'Үүлэн технологи',
    'ИоТ ба Edge Computing',
    'Блокчейн технологи',
    'Метаверс хөгжүүлэлт'
  ]

  const projects = [
    { name: 'AI-д суурилсан кибер аюулгүй байдлын систем', desc: '2026 онд AI ашиглан халдлагыг урьдчилан таамаглах систем.' },
    { name: 'Квантын криптографи', desc: 'Квантын алгоритмуудыг ашиглан аюулгүй мэдээллийн солилцоо.' },
    { name: 'Метаверс платформ', desc: 'Виртуал бодит байдалд зориулсан хамтын ажиллагааны платформ.' }
  ]

  return (
    <div className="app">
      <header className="header">
        <h1>Мягмардорж Гантулга танилцуулга</h1>
        <p className="subtitle">2026 оны технологийн трендүүдтэй</p>
        <p className="intro" onClick={() => setShowDetails(!showDetails)}>
          Сайн уу, би Гантулга - IT Инженер
        </p>
      </header>
      
      <nav className="nav">
        <button onClick={() => setActiveTab('about')} className={activeTab === 'about' ? 'active' : ''}>Миний тухай</button>
        <button onClick={() => setActiveTab('skills')} className={activeTab === 'skills' ? 'active' : ''}>Ур чадвар</button>
        <button onClick={() => setActiveTab('projects')} className={activeTab === 'projects' ? 'active' : ''}>Төслүүд</button>
        <button onClick={() => setActiveTab('contact')} className={activeTab === 'contact' ? 'active' : ''}>Холбоо</button>
      </nav>

      {activeTab === 'about' && (
        <section className="about">
          <h2>Миний Тухай</h2>
          <p>Би 2026 оны IT инженер бөгөөд технологийн дэвшилтэд анхаардаг. Хиймэл оюун ухаан, квантын тооцоолол, кибер аюулгүй байдал зэрэг салбаруудад ажиллаж байна.</p>
          <img src="/placeholder.jpg" alt="Миний зураг" className="photo" />
          {showDetails && (
            <div className="details">
              <p>2026 онд би шинэ технологийн трендүүдийг судалж, инновацийн төслүүдэд оролцож байна.</p>
            </div>
          )}
        </section>
      )}

      {activeTab === 'skills' && (
        <section className="skills">
          <h2>Ур Чадвар</h2>
          <ul>
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </section>
      )}

      {activeTab === 'projects' && (
        <section className="projects">
          <h2>Төслүүд</h2>
          {projects.map((project, index) => (
            <div key={index} className="project">
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </section>
      )}

      {activeTab === 'contact' && (
        <section className="contact">
          <h2>Холбоо Барих</h2>
          <p>Утас: +976 88665428</p>
          <p>Имэйл: gggantulga123@gmail.com</p>
          <p>LinkedIn: <a href="#">Миний LinkedIn</a></p>
        </section>
      )}
    </div>
  )
}

export default App