import { render, screen } from '@testing-library/react'
import BlogForm from './BlogForm.jsx'
import userEvent from '@testing-library/user-event'

test('<BlogForm /> calls the callback function correctly', async () => {
  const user = userEvent.setup()
  const createBlog = vi.fn()

  render(<BlogForm createBlog={createBlog} />)

  const inputTitle = screen.getByPlaceholderText('enter title here')
  const inputAuthor = screen.getByPlaceholderText('enter author here')
  const inputUrl = screen.getByPlaceholderText('enter url here')
  const createButton = screen.getByText('create')

  await user.type(inputTitle, 'Test title')
  await user.type(inputAuthor, 'Test author')
  await user.type(inputUrl, '01234567890test-url')
  await user.click(createButton)

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0].title).toBe('Test title')
  expect(createBlog.mock.calls[0][0].author).toBe('Test author')
  expect(createBlog.mock.calls[0][0].url).toBe('01234567890test-url')
})
