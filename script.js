const input = document.getElementById('inputBox');
const buttons = document.querySelectorAll('button');

let str = '';
for (let i = 0; i < buttons.length; i++) {
    let buttonElement = buttons[i];
    buttonElement.addEventListener('click', (e) => {
        let innerHTML = e.target.innerHTML;

        if (innerHTML === 'AC') {
            str = '';
        } else if (innerHTML === 'DEL') {
            str = str.substring(0, str.length - 1);
        } else if (innerHTML === '=') {
            try {
                str = eval(str); // ⚠ eval works but be careful
            } catch {
                str = "Error";
            }
        } else {
            str += innerHTML;
        }

        input.value = str;
    });
}