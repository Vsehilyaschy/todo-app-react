import {Component} from 'react';

class Footer extends Component {
    
    state = {
        taskTitle: ''
    }

    // Метод сохраняет значение из <input> в state
    onInputChange = (event) => {
        this.setState({
            taskTitle: event.target.value
        })
    }

    // Метод отправляет форму
    onSubmit = (event) => {
        event.preventDefault();
        console.log('Submit!');
        
        // Проверка на ввод текста в <input>
        if (this.state.taskTitle.trim()) {
            this.props.addItem(this.state.taskTitle);
        }
        
        // Очистка <input> после ввода задачи
        this.setState({
            taskTitle: ''
        })
    }

    render() { 
        return (
            <form onSubmit={this.onSubmit} className="footer">
                <input value={this.state.taskTitle} onChange={this.onInputChange} type="text" placeholder="Что необходимо сделать" className="form-control me-2" />
                <button type="submit" className="btn btn-primary">Добавить</button>
            </form>
        );
    }
}
 
export default Footer;