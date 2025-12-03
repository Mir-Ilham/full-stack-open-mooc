import { createSlice } from '@reduxjs/toolkit'

const notificationTypeSlice = createSlice({
  name: 'notificationType',
  initialState: 'success',
  reducers: {
    addNotificationType(state, action) {
      return action.payload
    }
  }
})

const { addNotificationType } = notificationTypeSlice.actions

export const setNotificationType = (notificationType) => {
  return (dispatch) => {
    dispatch(addNotificationType(notificationType))
  }
}

export default notificationTypeSlice.reducer
