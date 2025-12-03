import { createSlice } from '@reduxjs/toolkit'
import { setNotificationType } from './notificationTypeReducer'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: '',
  reducers: {
    addNotification(state, action) {
      return action.payload
    },
    resetNotification() {
      return ''
    }
  }
})

const { addNotification, resetNotification } = notificationSlice.actions

export const setNotification = (notification, type, timeout) => {
  return (dispatch) => {
    dispatch(addNotification(notification))
    dispatch(setNotificationType(type))
    setTimeout(() => {
      dispatch(resetNotification())
    }, timeout * 1000)
  }
}

export default notificationSlice.reducer
