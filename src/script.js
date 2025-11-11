const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');
const resetButton = document.querySelector('#reset-btn');

buttons.forEach((button)=>{

    button.addEventListener('click',(e)=>{

        if (e.target.id === 'amber'){
            body.style.backgroundColor = '#FFB900';
        };
        if (e.target.id === 'lime'){
            body.style.backgroundColor = '#9AE600';
        };
        if (e.target.id === 'emerald'){
            body.style.backgroundColor = '#00D492';
        };
        if (e.target.id === 'cyan'){
            body.style.backgroundColor = '#00B8DB';
        };

    });
});

resetButton.addEventListener('click',(e)=>{

    body.style.backgroundColor = 'white';
});