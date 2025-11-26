import {Component} from 'react';

import Header from './Header';
import Search from './Search';
import StatusBar from './StatusBar';
import List from './List';
import Footer from './Footer';

class App extends Component {

    // Описываем состояние
    state = {
        todoData: [
        {id: 0, title: 'Выпить кофе', important: false, done: false},
        {id: 1, title: 'Сделать React приложение', important: true, done: false},
        {id: 2, title: 'Позавтракать', important: false, done: true},
    ],
        term: '',
        status: 'all' // 'all', 'active', 'done'
    }

    // Изменяет какой-то параметр в нашей задаче, но какой, мы будем ей сообщать в param и узнаём для какой задачи это делать через id
    toggleParam = (id, param) => {
    this.setState((state) => {

            // Создаём новый массив, обходим задачи и изменяем определённую
            const newArray = state.todoData.map((task) => {
                return {
                    // Деструктурировали задачу
                    ...task,
                    // Изменили только то свойство, которое хотим изменить
                    [param]: id === task.id ? !task[param] : task[param]
                }
            })

            return {
                todoData: newArray
            }
        })
    }

    // Переключатель по кнопке "Важное"
    onToggleImportant = (id) => {
        // Передаём вызов метода для обновления конкретной задачи (id) и изменения нужного свойства через param, указав его в виде строки
        this.toggleParam(id, 'important');
    }

    // Переключатель выполненных задач по названию задачи
    onToggleDone = (id) => {
        // Передаём вызов метода для обновления конкретной задачи (id) и изменения нужного свойства через param, указав его в виде строки
        this.toggleParam(id, 'done'); 
    }

    // Метод удаляет задачу через метод filter()
    deleteItem = (id) => {
        this.setState((state) => {

            return {
                // Найти индекс задачи в массиве todoData и удалить эту задачу
                todoData: state.todoData.filter((task) => task.id !== id)
            }
        })
    }

    // Метод получает название задачи
    addItem = (title) => {

        // Добавляем новую задачу в state
        this.setState((state) => {

            // Новый ID
            const id = state.todoData[state.todoData.length - 1]['id'] + 1;
            console.log(id);
            
            // Описываем новую задачу
            const newItem = {id: id, title: title, important: false, done: false};

            // Формируем новый массив
            const newArray = [...state.todoData, newItem];

            return {
                todoData: newArray
            }
        })
    }

    // Метод по названию задачи
    search = (items, term) => {
        // Если поисковая фраза является пустой строкой
        if (term.trim().length === 0) {
            return items;
        }

        // Если в поисковой фразе что-то есть
        return items.filter((item) => {
            if (item.title.toLowerCase().indexOf(term.toLowerCase().trim()) > -1) {
                return true
            }
        })
    }

    // Метод будет принимать в себя поисковую фразу в <input> и меняет state компонента App
    changeTerm = (term) => {
        this.setState({
            term: term
        })
    }

    // Метод фильтрации по статусу задачи
    filterByStatus = (items, status) => {
        switch (status) {
            case 'all':
                return items;
            case 'active':
                return items.filter((item)=>{return item.done === false})
            case 'done':
                return items.filter((item)=>{return item.done === true})
            default:
                return items;
        }
    }

    // Метод обновляет значение для свойства status в state
    changeStatus = (status) => {
        this.setState({status: status})
    }

    render() {

        // Поиск по названию задачи
        const filteredBySearchItems = this.search(this.state.todoData, this.state.term);

        // Фильтр по статусу задачи
        const filteredByStatusItems = this.filterByStatus(filteredBySearchItems, this.state.status);

        return (
            <div>
                <Header />
                <div className="search">
                <Search changeTerm={this.changeTerm} term={this.state.term} />
                <StatusBar changeStatus={this.changeStatus} status={this.state.status} />
                </div>
                <List
                    data={filteredByStatusItems}
                    onToggleImportant={this.onToggleImportant}
                    onToggleDone={this.onToggleDone}
                    deleteItem={this.deleteItem}
                />
                <Footer addItem={this.addItem} />
            </div>
        );
    }
}

export default App;