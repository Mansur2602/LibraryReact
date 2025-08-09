import './App.css'

const cards = [
  {
    img: "Ведьмак.jpeg",
    text: "Геральт из Ривии — один из последних ведьмаков, бродячих охотников на чудовищ. В то время как первые книги цикла представляют собой сборники рассказов о приключениях Геральта.",
    button: "Прочитать"
  },
  {
    img: "ГарриПоттер.jpg",
    text: "Гарри Поттер — мальчик, который выжил. Его ждут приключения в школе магии Хогвартс.",
    button: "Прочитать"
  },
  {
    img: "Толкин.jpg",
    text: "Фродо Бэггинс отправляется в опасное путешествие, чтобы уничтожить Кольцо Всевластья.",
    button: "Прочитать"
  }
]

function Card() {
  return (
    <>
    <h1>Чтение бесплатно!</h1>
      <p>Количество книг: {cards.length}</p>
    <main>
      {cards.map((card, idx) => (
        <div className='card' key={idx}>
          <img className='cardImg' src={card.img} alt="" />
          <p>{card.text}</p>
          <button>{card.button}</button>
        </div>
      ))}
      </main>
    </>
  )
}

export default Card