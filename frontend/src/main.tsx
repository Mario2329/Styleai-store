import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const base = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/';

async function api(path: string, data?: any, token?: string) {
  const response = await fetch(base + path, {
    method: data === undefined ? 'GET' : 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(data === undefined ? {} : { body: JSON.stringify(data) }),
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error || result.detail || 'Error de servicio');
  return result;
}

function App() {
  const [products, setProducts] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [style, setStyle] = useState('Casual');
  const [category, setCategory] = useState('Todos');
  const [catalogCategory, setCatalogCategory] = useState('Todos');
  const [budget, setBudget] = useState(150);
  const [search, setSearch] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [message, setMessage] = useState('');
  const [accountMessage, setAccountMessage] = useState('');
  const [exchangeMessage, setExchangeMessage] = useState('');
  const [history, setHistory] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  const run = async (fn: () => Promise<any>) => {
    try {
      await fn();
    } catch (error: any) {
      setMessage(error.message);
    }
  };

  const runAccount = async (fn: () => Promise<any>) => {
    try {
      await fn();
    } catch (error: any) {
      setAccountMessage(error.message);
    }
  };

  const loadProducts = () => run(async () => setProducts(await api('products/')));

  useEffect(() => {
    window.scrollTo(0, 0);
    loadProducts();
  }, []);

  const addToCart = (product: any) =>
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
              : item,
          )
        : [...current, { ...product, quantity: 1 }];
    });

  const cards = (rows: any[]) => (
    <div className="product-grid">
      {rows.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-photo">
            {product.image ? (
              <img src={product.image} alt={product.name} loading="lazy" />
            ) : (
              <div className="placeholder">STYLE / {product.style}</div>
            )}
            <span className="product-tag">{product.category === 'Todos' ? product.style : product.category}</span>
            <button
              className={`favorite-toggle ${favorites.includes(product.id) ? 'is-favorite' : ''}`}
              type="button"
              aria-label={favorites.includes(product.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              aria-pressed={favorites.includes(product.id)}
              onClick={() =>
                setFavorites((current) =>
                  current.includes(product.id)
                    ? current.filter((id) => id !== product.id)
                    : [...current, product.id],
                )
              }
            >
              {favorites.includes(product.id) ? '♥' : '♡'}
            </button>
          </div>
          <div className="product-info">
            <p className="product-meta">{product.size} · {product.color}</p>
            <h3>{product.name}</h3>
            <div className="product-purchase">
              <p className="product-price">S/ {Number(product.price).toFixed(2)}</p>
              <button
                className="add-button"
                disabled={!product.stock}
                onClick={() => addToCart(product)}
                type="button"
              >
                {product.stock ? 'Añadir a la bolsa' : 'Agotado'}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      catalogCategory === 'Todos' ||
      (catalogCategory === 'Mujer'
        ? product.category === 'Mujer'
        : product.category === 'Hombre' || product.category === 'Todos');
    return matchesSearch && matchesCategory;
  });

  const handleExchange = async () => {
    try {
      const result = await api('exchange/');
      setExchangeMessage(`Tipo de cambio USD/PEN: ${result.PEN}`);
    } catch (error: any) {
      setExchangeMessage(error.message);
    }
  };

  return (
    <>
      <div className="announcement">
        ENVÍO GRATIS EN COMPRAS MAYORES A S/ 150 <span>·</span> NUEVA TEMPORADA 2026
      </div>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="StyleAI Store, inicio">
          <span className="brand-symbol">S</span>
          <span>STYLEAI<small>STORE</small></span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a href="#catalogo">Novedades</a>
          <a href="#catalogo" onClick={() => setCatalogCategory('Mujer')}>Mujer</a>
          <a href="#catalogo" onClick={() => setCatalogCategory('Todos')}>Colección</a>
          <a href="#ia">Encuentra tu estilo</a>
        </nav>
        <div className="header-actions">
          <a href="#favoritos" aria-label={`${favorites.length} favoritos`}>
            ♡ <span>{favorites.length}</span>
          </a>
          <a href="#carrito" className="bag-link">
            Bolsa <span>{cart.reduce((total, product) => total + product.quantity, 0)}</span>
          </a>
          <a className="admin-link" href={base.replace(/api\/$/, 'admin/')}>Admin</a>
        </div>
      </header>
      <main className="store-main">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">ESTILO PARA TODOS LOS DÍAS · 2026</p>
            <h1>
              Vístete para
              <br />
              <em>ser tú.</em>
            </h1>
            <p className="hero-description">
              Prendas que hablan de ti. Encuentra tus nuevos favoritos y crea un estilo tan único como tú.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="#catalogo">Comprar colección</a>
              <a className="text-link" href="#ia">Descubre tu look <span>→</span></a>
            </div>
            <p className="hero-note">✦ Básicos con personalidad. Hechos para durar.</p>
          </div>
          <div className="hero-visual">
            <img src="/images/polo-oversize.png" alt="Look urbano con polo oversize" />
            <div className="hero-sticker">
              <span>NEW</span>
              <strong>Tu nueva<br />forma de vestir</strong>
            </div>
            <span className="hero-caption">STYLE NOTES — 01 / 26</span>
          </div>
        </section>

        <div className="benefit-strip">
          <span>✦ Estilo que va contigo</span>
          <span>Envíos a todo el Perú</span>
          <span>Compra segura</span>
          <span>Moda para todos los días</span>
        </div>

        {message && <p className="global-message" role="status">{message}</p>}

        <section id="catalogo" className="collection-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                {catalogCategory === 'Mujer' ? 'ESTILO QUE HABLA DE TI' : 'DESCUBRE TU PRÓXIMO FAVORITO'}
              </p>
              <h2>{catalogCategory === 'Mujer' ? 'Colección mujer' : 'La colección'}</h2>
            </div>
            <span className="collection-count">{visibleProducts.length} prendas</span>
          </div>
          <div className="catalog-toolbar">
            <div className="category-tabs" aria-label="Filtrar por categoría">
              {['Todos', 'Hombre', 'Mujer'].map((option) => (
                <button
                  className={catalogCategory === option ? 'active' : ''}
                  key={option}
                  onClick={() => setCatalogCategory(option)}
                  type="button"
                >
                  {option === 'Todos' ? 'Todo' : option}
                </button>
              ))}
            </div>
            <label className="search-field">
              <span aria-hidden="true">⌕</span>
              <input
                aria-label="Buscar prendas"
                placeholder="Buscar prendas"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>
          {cards(visibleProducts)}
        </section>

        <section id="ia" className="style-assistant">
          <div className="assistant-copy">
            <p className="eyebrow">UN LOOK A TU MEDIDA</p>
            <h2>Un poco de ayuda.<br /><em>Mucho estilo.</em></h2>
            <p>Cuéntanos qué te gusta y cuánto quieres gastar. Te ayudamos a encontrar prendas que van contigo.</p>
            <span className="assistant-mark">STYLEAI / PERSONAL SHOPPER</span>
          </div>
          <div className="assistant-controls">
            <label>
              ¿Qué estilo buscas?
              <select value={style} onChange={(event) => setStyle(event.target.value)}>
                {['Casual', 'Elegante', 'Deportivo', 'Urbano'].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              Para quién
              <select value={category} onChange={(event) => setCategory(event.target.value)}>
                {['Todos', 'Hombre', 'Mujer'].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="budget-control">
              <span>Presupuesto por prenda <strong>S/ {budget}</strong></span>
              <input
                type="range"
                min="30"
                max="500"
                step="10"
                value={budget}
                onChange={(event) => setBudget(+event.target.value)}
              />
            </label>
            <button
              className="button-primary"
              onClick={() =>
                run(async () => {
                  const result = await api('recommend/', { style, category, budget });
                  setRecommendations(result);
                  setMessage(result.length ? 'Recomendaciones generadas' : 'Sin coincidencias');
                })
              }
            >
              Encontrar mi look <span>→</span>
            </button>
          </div>
        </section>
        {recommendations.length > 0 && (
          <section className="recommendation-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">SELECCIONADO PARA TI</p>
                <h2>Tu selección</h2>
              </div>
            </div>
            {cards(recommendations)}
          </section>
        )}

        <section id="favoritos" className="favorites-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GUARDA LO QUE TE GUSTA</p>
              <h2>Tus favoritos</h2>
            </div>
            <span className="collection-count">{favorites.length} guardados</span>
          </div>
          {favorites.length
            ? cards(products.filter((product) => favorites.includes(product.id)))
            : <p className="empty-note">Todavía no tienes favoritos. Toca el corazón en una prenda para guardarla.</p>}
        </section>

        <section className="account-layout">
          <div id="carrito" className="account-panel cart-panel">
            <p className="eyebrow">TU SELECCIÓN</p>
            <h2>La bolsa</h2>
            {cart.length ? (
              <div className="cart-items">
                {cart.map((product) => (
                  <div className="cart-item" key={product.id}>
                    <img src={product.image || '/images/polo-basico.png'} alt="" />
                    <div className="cart-item-info">
                      <strong>{product.name}</strong>
                      <span>Cantidad: {product.quantity}</span>
                    </div>
                    <strong>S/ {(product.price * product.quantity).toFixed(2)}</strong>
                    <button
                      className="remove-item"
                      aria-label={`Quitar ${product.name} de la bolsa`}
                      onClick={() => setCart((current) => current.filter((item) => item.id !== product.id))}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-note">Tu bolsa está esperando algo especial.</p>
            )}
            <div className="cart-total">
              <span>Total</span>
              <strong>S/ {cart.reduce((total, product) => total + product.price * product.quantity, 0).toFixed(2)}</strong>
            </div>
            <button
              className="button-primary full-button"
              disabled={!token || !cart.length}
              onClick={() =>
                run(async () => {
                  const result = await api(
                    'orders/',
                    { items: cart.map((product) => ({ id: product.id, quantity: product.quantity })) },
                    token,
                  );
                  setCart([]);
                  setMessage(`Pedido registrado #${result.id}`);
                  loadProducts();
                })
              }
            >
              Finalizar pedido
            </button>
            <small className="panel-hint">Necesitas iniciar sesión para registrar el pedido. No se realizan cobros.</small>
          </div>

          <div id="cuenta" className="account-panel">
            <p className="eyebrow">BIENVENIDO A STYLEAI</p>
            <h2>Tu cuenta</h2>
            <label className="account-field">
              Usuario
              <input
                placeholder="Tu usuario"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </label>
            <label className="account-field">
              Contraseña
              <input
                type="password"
                placeholder="Tu contraseña"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <div className="account-buttons">
              <button
                className="button-primary"
                disabled={!username.trim() || !password}
                onClick={() =>
                  runAccount(async () => {
                    await api('register/', { username: username.trim(), password });
                    setAccountMessage('Cuenta creada. Ahora puedes iniciar sesión.');
                  })
                }
              >
                Crear cuenta
              </button>
              <button
                className="button-secondary"
                disabled={!username.trim() || !password}
                onClick={() =>
                  runAccount(async () => {
                    const result = await api('token/', { username: username.trim(), password });
                    setToken(result.access);
                    setPassword('');
                    setHistory([]);
                    setAccountMessage(`Sesión iniciada como ${username.trim()}.`);
                  })
                }
              >
                Entrar
              </button>
            </div>
            <div className="account-session">
              <button
                className="text-button"
                disabled={!token}
                onClick={() => {
                  setToken('');
                  setHistory([]);
                  setAccountMessage('Sesión cerrada.');
                }}
              >
                Cerrar sesión
              </button>
              <button
                className="text-button"
                disabled={!token}
                onClick={() =>
                  runAccount(async () => {
                    const result = await api('orders/', undefined, token);
                    setHistory(result);
                    setAccountMessage(
                      result.length ? 'Historial de pedidos:' : 'Aún no tienes pedidos registrados.',
                    );
                  })
                }
              >
                Ver historial
              </button>
            </div>
            {accountMessage && <p className="inline-message" role="status">{accountMessage}</p>}
            {history.map((order) => (
              <p className="history-item" key={order.id}>
                Pedido #{order.id} — S/ {order.total} — {order.status}
              </p>
            ))}
          </div>
        </section>

        <section className="exchange-strip">
          <div>
            <p className="eyebrow">UNA TIENDA PENSADA PARA TI</p>
            <h2>El estilo también está en los detalles.</h2>
          </div>
          <div className="exchange-action">
            <button className="button-secondary" onClick={handleExchange}>Consultar tipo de cambio</button>
            {exchangeMessage && <p role="status">{exchangeMessage}</p>}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-symbol">S</span>
          <span>STYLEAI<small>STORE</small></span>
        </a>
        <span>Moda para expresarte. STYLEAI STORE · 2026</span>
        <a href={base.replace(/api\/$/, 'admin/')}>Administración</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
