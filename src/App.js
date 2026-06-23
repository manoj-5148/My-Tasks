import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './App.css'

// These are the lists used in the application. You can move them to any component needed.

const tagsList = [
  {
    optionId: 'HEALTH',
    displayText: 'Health',
  },
  {
    optionId: 'EDUCATION',
    displayText: 'Education',
  },
  {
    optionId: 'ENTERTAINMENT',
    displayText: 'Entertainment',
  },
  {
    optionId: 'SPORTS',
    displayText: 'Sports',
  },
  {
    optionId: 'TRAVEL',
    displayText: 'Travel',
  },
  {
    optionId: 'OTHERS',
    displayText: 'Others',
  },
]

// Replace your code here
class App extends Component {
  state = {
    taskInput: '',
    selectedTag: tagsList[0].optionId,
    tasks: [],
    activeTag: 'ALL',
  }

  handleChangeInput = e => {
    this.setState({taskInput: e.target.value})
  }

  handleChangeTag = e => {
    this.setState({selectedTag: e.target.value})
  }

  addTask = e => {
    e.preventDefault()
    const {taskInput, selectedTag} = this.state

    if (taskInput !== '') {
      const newTask = {
        id: uuidv4(),
        name: taskInput,
        tag: selectedTag,
      }

      this.setState(prev => ({
        tasks: [...prev.tasks, newTask],
        taskInput: '',
        selectedTag: tagsList[0].optionId,
      }))
    }
  }

  filterByTag = tagId => {
    this.setState({activeTag: tagId})
  }

  getFilteredTasks = () => {
    const {tasks, activeTag} = this.state
    if (activeTag === 'ALL') return tasks
    return tasks.filter(task => task.tag === activeTag)
  }

  render() {
    const {taskInput, selectedTag, activeTag} = this.state
    const filteredTasks = this.getFilteredTasks()

    return (
      <div className="app">
        <h1>Create a task</h1>
        <form onSubmit={this.addTask}>
          <label htmlFor="task">Task</label>
          <input
            type="text"
            id="task"
            placeholder="Enter the task here"
            value={taskInput}
            onChange={this.handleChangeInput}
          />
          <label htmlFor="tags">Tags</label>
          <select id="tags" value={selectedTag} onChange={this.handleChangeTag}>
            {tagsList.map(tag => (
              <option key={tag.optionId} value={tag.optionId}>
                {tag.displayText}
              </option>
            ))}
          </select>

          <button type="submit">Add Task</button>
        </form>

        <h1>Tags</h1>
        <ul>
          <li key="ALL">
            <button
              type="button"
              onClick={() => this.filterByTag('ALL')}
              className={activeTag === 'ALL' ? 'active' : ''}
            >
              All
            </button>
          </li>
          {tagsList.map(tag => (
            <li key={tag.optionId}>
              <button
                type="button"
                onClick={() => this.filterByTag(tag.optionId)}
                className={activeTag === tag.optionId ? 'active' : ''}
              >
                {tag.displayText}
              </button>
            </li>
          ))}
        </ul>

        <h1>Tasks</h1>
        <ul>
          {filteredTasks.length === 0 ? (
            <p>No Tasks Added Yet</p>
          ) : (
            filteredTasks.map(task => (
              <li key={task.id}>
                <p>{task.name}</p>
                <p>{task.tag}</p>
              </li>
            ))
          )}
        </ul>
      </div>
    )
  }
}

export default App
