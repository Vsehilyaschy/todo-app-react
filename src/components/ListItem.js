import {Component} from 'react';

// Компонент, основанный на классе
class ListItem extends Component {

    // С помощью метода render() вывели разметку для отображения на экран
    render() {

        // Деструктурируем задачу this.props.task в отдельную переменную task и другие методы
        const {task, onToggleDone, onToggleImportant, deleteItem} = this.props;

        // Запишем в переменную класс todo-item, который есть изначально у тега <li>
        let classNames = 'todo-item';

        // После объявления переменной мы напишем условие, которое будет смотреть чему равно свойство important в состоянии (state) данного компонента. Если в important будет равно true, то тогда к этим классам мы добавим класс important
        if (task.important) {
            classNames += ' important';
        }

        if (task.done) {
            classNames += ' done'
        }

        return (
            <li className={classNames}>
                <span onClick={() => {onToggleDone(task.id)}} className="todo-item-text">{task.title}</span>
                <div className="btn-group">
                    <button onClick={() => {onToggleImportant(task.id)}} role="button" className="btn btn-outline-dark btn-sm">Важное</button>
                    <button onClick={() => {deleteItem(task.id)}} role="button" className="btn btn-outline-danger btn-sm">Удалить</button>
                </div>
            </li>
        )
    }
}

export default ListItem;