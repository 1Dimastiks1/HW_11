const bankAccount = {
  ownerName: "Dmytro",
  accountNumber: "1234567890",
  balance: 1000,
  deposit(amount) {
    if (isNaN(amount) || amount <= 0) {
      alert("Введено некоректну суму.");
      return;
    }
    this.balance += amount;
    alert(`Рахунок поповнено. Залишок на рахунку: ${this.balance} грн`);
  },
  withdraw(amount) {
    if (isNaN(amount) || amount <= 0) {
      alert("Введено некоректну суму.");
      return;
    }
    if (amount > this.balance) {
      alert("Недостатньо коштів на рахунку.");
      return;
    }
    this.balance -= amount;
    alert(`Готівку отримано. Залишок на рахунку: ${this.balance} грн`);
  }
};

const bankAmount = Number(prompt("Введіть суму:"));
if (confirm("Натисніть OK, щоб поповнити рахунок, або Cancel, щоб зняти готівку.")) {
  bankAccount.deposit(bankAmount);
} else {
  bankAccount.withdraw(bankAmount);
}

const weather = {
  temperature: Number(prompt("Введіть температуру:")),
  humidity: 60,
  windSpeed: 10,
  isBelowZero() {
    return this.temperature < 0;
  }
};

if (weather.isBelowZero()) {
  alert("температура нижче 0 градусів Цельсія");
} else {
  alert("температура вище або рівна 0 градусів Цельсія");
}

const user = {
  name: "Dmytro",
  email: "test@gmail.com",
  password: "12345",
  login() {
    const enteredEmail = prompt("Введіть email:");
    const enteredPassword = prompt("Введіть password:");
    if (enteredEmail === this.email && enteredPassword === this.password) {
      alert("Вхід успішний.");
    } else {
      alert("Неправильний email або password.");
    }
  }
};

user.login();

const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 8.8,
  hasHighRating() {
    return this.rating > 8;
  }
};

console.log(movie.title);
console.log(movie.director);
console.log(movie.year);
console.log(movie.rating);
console.log(movie.hasHighRating());