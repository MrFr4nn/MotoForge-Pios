export const ValidationService = {
  // Email validation
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  // Password validation
  isValidPassword: (password) => {
    return password && password.length >= 6
  },

  // Phone validation
  isValidPhone: (phone) => {
    const phoneRegex = /^\+?[\d\s\-()]{10,}$/
    return phoneRegex.test(phone)
  },

  // Name validation
  isValidName: (name) => {
    return name && name.trim().length >= 2
  },

  // Number validation
  isValidNumber: (num) => {
    return !isNaN(num) && Number(num) > 0
  },

  // URL validation
  isValidUrl: (url) => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  },

  // Date validation
  isValidDate: (date) => {
    return date instanceof Date && !isNaN(date)
  },

  // Register form validation
  validateRegister: (data) => {
    const errors = {}

    if (!data.firstName || !ValidationService.isValidName(data.firstName)) {
      errors.firstName = 'Unesite ispravno ime'
    }

    if (!data.lastName || !ValidationService.isValidName(data.lastName)) {
      errors.lastName = 'Unesite ispravno prezime'
    }

    if (!data.email || !ValidationService.isValidEmail(data.email)) {
      errors.email = 'Unesite ispravnu email adresu'
    }

    if (!data.password || !ValidationService.isValidPassword(data.password)) {
      errors.password = 'Lozinka mora biti najmanje 6 znakova'
    }

    return errors
  },

  // Login form validation
  validateLogin: (data) => {
    const errors = {}

    if (!data.email || !ValidationService.isValidEmail(data.email)) {
      errors.email = 'Unesite ispravnu email adresu'
    }

    if (!data.password) {
      errors.password = 'Unesite lozinku'
    }

    return errors
  },

  // Event form validation
  validateEvent: (data) => {
    const errors = {}

    if (!data.name || data.name.trim().length < 3) {
      errors.name = 'Naziv mora biti najmanje 3 znaka'
    }

    if (!data.competitionType) {
      errors.competitionType = 'Odaberite tip natjecanja'
    }

    if (!data.location) {
      errors.location = 'Odaberite lokaciju'
    }

    if (!data.date) {
      errors.date = 'Odaberite datum'
    }

    if (!data.maxCapacity || !ValidationService.isValidNumber(data.maxCapacity)) {
      errors.maxCapacity = 'Unesite ispravni maksimalni kapacitet'
    }

    return errors
  }
}

export default ValidationService
