// Componente con props 
function Saludo(props) {
    return (
        <h2 className="text-center text-muted mt-3">{props.leyenda}</h2>
    );
}

// Botón simple
function BtnEnviar() {
    return (
        <div className="text-center mt-3">
            <button type="button" className="btn btn-primary btn-lg">
                ¡Cotizar Ahora!
            </button>
        </div>
    );
}

// Card de imagen, recibe props
function Imagen(props) {
    return (
        <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
                <img 
                    src={props.src} 
                    className="card-img-top" 
                    alt={props.titulo} 
                />
                <div className="card-body text-center">
                    <h5 className="card-title">{props.titulo}</h5>
                    <p className="card-text">{props.descripcion}</p>
                    <button className="btn btn-outline-dark">Ver más</button>
                </div>
            </div>
        </div>
    );
}

// Arreglo con motos (uso de map → técnica JS )
function Galeria() {
    const motos = [
        {
            src: "https://tse3.mm.bing.net/th/id/OIP.Oms04tm525BGYu3mk2QMvwHaEK?pid=Api&P=0&h=180",
            titulo: "Bajaj N 250",
            descripcion: "Estilo único y freno ABS."
        },
        {
            src: "https://tse2.mm.bing.net/th/id/OIP.33ACae3uJx1bXqSkbCBKagHaFB?pid=Api&P=0&h=180",
            titulo: "Bajaj Discover 125",
            descripcion: "Ligera, económica y confiable para el día a día."
        },
        {
            src: "https://tse4.mm.bing.net/th/id/OIP.1dbLGx7EeE02fpwperbkCgHaF7?pid=Api&P=0&h=180",
            titulo: "Bajaj NS 200",
            descripcion: "Máxima eficiencia de combustible y resistencia."
        },
        {
            src: "https://tse4.mm.bing.net/th/id/OIP.plLskxFii59p-G1onPCmaQHaEq?pid=Api&P=0&h=180",
            titulo: "Bajaj Pulsar RS200",
            descripcion: "Deportiva y agresiva, lista para correr."
        }
    ];

    return (
        <section className="container mt-5">
            <h1 className="text-center mb-4">Modelos Destacados</h1>
            <div className="row">
                {motos.map((moto, index) => (
                    <Imagen 
                        key={index}
                        src={moto.src}
                        titulo={moto.titulo}
                        descripcion={moto.descripcion}
                    />
                ))}
            </div>
        </section>
    );
}

// App principal
function App() {
    return (
        <div>
            <header className="bg-dark text-white text-center p-4">
                <h1>Bienvenido a Bajaj Motos</h1>
            </header>
            
            <Saludo leyenda="Cada kilómetro cuenta una historia" />
            <BtnEnviar />
            <Galeria />

            <footer className="bg-light text-center p-3 mt-5">
                <p className="mb-0">&copy; Rosaura Noemi Perez Elias</p>
            </footer>
        </div>
    );
}

// Renderizado
ReactDOM.render(<App />, document.getElementById('root'));
