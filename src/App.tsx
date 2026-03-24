
import './App.css'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      <header>
        <span className="site-title">Yasin Duman</span>
        <nav aria-label="Ana navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        <section id="hakkimda">
          <h2>Hakkımda</h2>
          <div className="about-content">
            <figure>
              <img src="./assets/profil.jpg" alt="Yasin Duman profil fotoğrafı" />
            </figure>
            <div>
              <p>
                Merhaba, ben Yasin Duman. Fırat Üniversitesi'nde Yazılım Mühendisliği okuyorum.
                Roblox Studio üzerinde Lua ile, ana akım sanal dünyalar için ise Unreal Engine ve C++ ile oyun geliştiriyorum. 
                Ayrıca C# ve Java kullanarak sağlam yapıya sahip uygulama (App) geliştirmesi yapıyor; veri tabanı mimarilerini MySQL, PostgreSQL ve Microsoft SQL Server (MSSQL) ile kurguluyorum. Kullanıcı arayüzleri oluşturmak adına HTML ve CSS becerilerine de sahibim.
              </p>
              <ul className="skill-tags" role="list" aria-label="Beceri etiketleri">
                <li>Roblox / Lua</li>
                <li>Unreal Engine / C++</li>
                <li>Java & C#</li>
                <li>MySQL / PostgreSQL / MSSQL</li>
                <li>HTML / CSS</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projeler">
          <h2>Projelerim</h2>
          <div className="project-grid">
            <article className="project-card">
              <div className="card-image-wrapper">
                <img src="https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=400&h=200" alt="Oyun motoru arayüzü" />
              </div>
              <h3>Karanlık Orman - 2D Platform</h3>
              <p>Lua kullanarak geliştirdiğim aksiyon-platform oyunu. Gelişmiş piksel sanatı, akıcı karakter mekanikleri ve zorlu bölüm tasarımları içerir.</p>
              <ul className="skill-tags">
                <li>Lua</li>
                <li>Oyun Geliştirme</li>
                <li>Pixel Art</li>
              </ul>
            </article>

            <article className="project-card">
              <div className="card-image-wrapper">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400&h=200" alt="C++ kod ekranı" />
              </div>
              <h3>Vortex Oyun Motoru</h3>
              <p>C++ ile sıfırdan geliştirdiğim hafif siklet 3D render ve fizik motoru. Gelişmiş ışıklandırma ve katı cisim dinamiği (rigid body physics) sunar.</p>
              <ul className="skill-tags">
                <li>C++</li>
                <li>OpenGL</li>
                <li>Fizik Motoru</li>
              </ul>
            </article>

            <article className="project-card">
              <div className="card-image-wrapper">
                <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=400&h=200" alt="Sunucu odası" />
              </div>
              <h3>Multiplayer Sunucu Altyapısı</h3>
              <p>Java, C# ve SQL kullanarak tasarladığım ölçeklenebilir ve gerçek zamanlı çok oyunculu (multiplayer) sunucu mimarisi.</p>
              <ul className="skill-tags">
                <li>Java</li>
                <li>C#</li>
                <li>SQL</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="iletisim">
          <h2>İletişim</h2>
          <form>
            <div className="form-group">
              <label htmlFor="name">Ad Soyad:</label>
              <input
                type="text"
                id="name"
                name="name"
                minLength={3}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">E-posta:</label>
              <input
                type="email"
                id="email"
                name="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mesaj:</label>
              <textarea
                id="message"
                name="message"
                minLength={10}
                required
              ></textarea>
            </div>
            <button type="submit">Gönder</button>
          </form>
        </section>
      </main>

      <footer>
        <p>© 2025 Yasin Duman</p>
      </footer>
    </>
  )
}

export default App