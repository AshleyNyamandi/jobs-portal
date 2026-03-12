  // Validate functions
export  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required"
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address"
    return "";
  }

export const validatePassword = (password) => {
    if (!password) return "Password is required"
    if (password.length < 8) return "Password must be atleast 8 characters"
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!strongPasswordRegex.test(password)) return "Password must have atleast have a uppercase, lowercase, number and a special character."
    return ""
  }


export const validateAvatar = (file) => {
  if (!file) return "";

  const allowedtypes = ["image/jpeg", "image/jpg", "image/png"]
  if (!allowedtypes.includes(file.type)) {
    return "Avater must PNG or JPG"
  }

  const maxSize = 5*1024*1024 // 5MB

  if (file.size > maxSize) {
    return "Avatar must be less than 5MB"
  }

  return ""
}
  
