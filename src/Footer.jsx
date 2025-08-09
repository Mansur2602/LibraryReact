import './App.css'
function Footer() {
    return (
        <>
            <footer>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', color: 'white', padding: '20px' }}>
                    <img className='icon' src="book.jpg" alt="" />
                    <span>Мои соцсети:</span>
                    <a href="https://vk.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>VK</a>
                    <a href="https://t.me" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>Telegram</a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }}>Instagram</a>
                </div>
            </footer>
        </>
    )
}
export default Footer