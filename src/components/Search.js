// Передали props в параметры для того, чтобы работать с ними
function Search(props) {
    return (
            <input
                onChange={(event) => {props.changeTerm(event.target.value)}}
                value={props.term}
                type="text"
                placeholder="введите фразу для поиска"
                className="form-control me-2"
            />
    );
}

export default Search;