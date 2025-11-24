/* eslint-disable react/prop-types */
import { useNavigate } from 'react-router-dom'
import { useField } from '../hooks'

const CreateNew = (props) => {
  const { reset: resetContent, ...contentProps } = useField('text')
  const { reset: resetAuthor, ...authorProps } = useField('text')
  const { reset: resetInfo, ...infoProps } = useField('text')
  
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    props.addNew({
      content: contentProps.value,
      author: authorProps.value,
      info: infoProps.value,
      votes: 0
    })
    navigate('/anecdotes')
  }

  const handleReset = () => {
    resetContent()
    resetAuthor()
    resetInfo()
  }

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          content
          <input name='content' {...contentProps} />
        </div>
        <div>
          author
          <input name='author' {...authorProps} />
        </div>
        <div>
          url for more info
          <input name='info' {...infoProps} />
        </div>
        <button>create</button>
      </form>

      <button onClick={handleReset}>reset</button>
    </div>
  )

}

export default CreateNew