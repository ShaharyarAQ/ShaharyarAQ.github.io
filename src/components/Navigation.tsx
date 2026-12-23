import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Moon, Sun } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
export default function Navigation({ theme, toggle }: { theme: string; toggle: () => void }) {
    const navigate = useNavigate();
    const location = useLocation();
    const [expanded, setExpanded] = useState(false);
    function go(id: string) {
        setExpanded(false);
        if (location.pathname === '/') { document.getElementById(id)?.scrollIntoView(); } else navigate('/', { state: { section: id } });
    }
    return <Navbar expand="lg" sticky="top" expanded={expanded} onToggle={setExpanded} className="site-nav">
        <Container fluid className="main-container px-3 px-md-4 px-lg-5 position-relative">

            <div className="d-flex gap-2 ms-auto order-lg-3 theme-controls">
                <Button
                    variant="outline-secondary"
                    onClick={toggle}
                    aria-label="Toggle color theme"
                >
                    {theme === 'dark' ? <Sun size={18}  /> : <Moon size={18} />}
                </Button>

                <Navbar.Toggle aria-controls="navigation" />
            </div>

            <Navbar.Collapse id="navigation">
                <Nav className="mx-auto gap-lg-3">
                    {['About', 'Experience', 'Education', 'Skills', 'Projects', 'Contact'].map(x => (
                        <Nav.Link
                            as="button"
                            key={x}
                            onClick={() => go(x.toLowerCase())}
                        >
                            {x}
                        </Nav.Link>
                    ))}
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>
}
