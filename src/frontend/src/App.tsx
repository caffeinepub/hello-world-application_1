import { HelloWorld } from './components/HelloWorld';
import { Footer } from './components/Footer';

function App() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
            <main className="flex-1 flex items-center justify-center px-4 py-12">
                <HelloWorld />
            </main>
            <Footer />
        </div>
    );
}

export default App;
