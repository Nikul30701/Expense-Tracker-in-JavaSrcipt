   const balance = document.getElementById('balance-amount');
    const money_plus = document.getElementById('money-plus');
    const money_minus = document.getElementById('money-minus');
    const list = document.getElementById('list');
    const form = document.getElementById('form');
    const text = document.getElementById('text');
    const amount = document.getElementById('amount');

    // Get Transactions from memory (localStorage not available in Claude artifacts)
    let transactions = [];

    // Add transaction
    function addTransaction(e) {
      e.preventDefault();

      if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please enter text and amount');
      } else {
        const transaction = {
          id: Date.now(),
          text: text.value,
          amount: +amount.value
        };

        transactions.push(transaction);
        addTransactionDOM(transaction);
        updateValues();
        
        text.value = '';
        amount.value = '';
      }
    }

    // Add transaction to DOM
    function addTransactionDOM(transaction) {
      const sign = transaction.amount < 0 ? '-' : '+';
      const item = document.createElement('li');

      item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

      item.innerHTML = `
        ${transaction.text} <span>${sign}₹${Math.abs(transaction.amount).toFixed(2)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">×</button>
      `;

      list.appendChild(item);
    }

    // Update balance, income, expense
    function updateValues() {
      const amounts = transactions.map(transaction => transaction.amount);

      const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
      
      const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);

      const expense = (
        amounts.filter(item => item < 0)
          .reduce((acc, item) => acc + item, 0) * -1
      ).toFixed(2);

      balance.innerHTML = `₹${total}`;
      money_plus.innerHTML = `+₹${income}`;
      money_minus.innerHTML = `-₹${expense}`;
    }

    // Remove transactions
    function removeTransaction(id) {
      transactions = transactions.filter(transaction => transaction.id !== id);
      init();
    }

    // Init app
    function init() {
      list.innerHTML = '';
      transactions.forEach(addTransactionDOM);
      updateValues();
    }

    init();
    form.addEventListener('submit', addTransaction);
