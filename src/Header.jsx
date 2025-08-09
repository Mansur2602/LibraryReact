import './App.css'
function Header()
{
    return(
        <>
        <nav>
            <img className='icon' src="book.jpg" alt="" />
            <div className='navBar'>
        <ul>
            <li><a href="">Главное</a></li>
            <li><a href="">Купить книгу</a></li>
            <li><a href="">О нас</a></li>
            <li><a href="">Сообщество</a></li>
            <li><a href="">Чат</a></li>
        </ul>
        <p>Номер: +77907654192</p>
        <p>Почта: Revalitop@gmail.com</p>
        </div>
        
       </nav>
        </>
    )
}
export default Header