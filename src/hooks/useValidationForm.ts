import * as yup from 'yup'
import { VALIDATION_CONTENT } from '~/constants/validationContent'
import { useLanguage } from '~/contexts/LanguageContext'

function useValidationForm() {
  const { language } = useLanguage()

  const shippingFrom = yup.object({
    firstName: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('first name', language))
      .matches(/^[^\d]*$/, 'First name must not contain numbers'),
    lastName: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('last name', language))
      .matches(/^[^\d]*$/, 'Last name must not contain numbers'),
    email: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('email', language))
      .email(language === 'vi' ? VALIDATION_CONTENT.EMAIL_FORMAT.vi : VALIDATION_CONTENT.EMAIL_FORMAT.en),
    country: yup
      .string()
      .required(VALIDATION_CONTENT.SELECT('country', language))
      .typeError(VALIDATION_CONTENT.SELECT('country', language)),
    stateOrProvince: yup
      .string()
      .required(VALIDATION_CONTENT.SELECT('province', language))
      .typeError(VALIDATION_CONTENT.SELECT('province', language)),
    phone: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('phone number', language))
      .matches(/^\+?\d+$/, 'Phone number must contain only digits.'),
    // phone: yup
    //   .string()
    //   .min(10, 'Phone number must be ten digits')
    //   .max(10, 'Phone number must be ten digits')
    //   .required(VALIDATION_CONTENT.REQUIRED('phone number'))
    //   .matches(/^\d+$/, 'Phone number must contain only digits.')
    //   .matches(/^((0|\+84)(3|5|7|8|9))[0-9]{8}$/, 'Phone number is invalid.'),
    addressDetail: yup.string().required(VALIDATION_CONTENT.REQUIRED('address detail', language))
  })

  const paymentFrom = yup.object({
    paymentMethod: yup.string().required(VALIDATION_CONTENT.SELECT('payment method', language)),
    cardNumber: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('card number', language))
      .length(16, 'Invalid card number'),
    expirationDate: yup
      .string()
      .required('Expiry date is required')
      .test('valid-month', 'Invalid month', function (value) {
        if (!value) {
          return false
        }
        const [month] = value.split('/').map((item) => parseInt(item, 10))
        return month >= 1 && month <= 12
      })
      .test('is-future-date', 'Expiry date must be in the future', function (value) {
        if (!value) {
          return false
        }
        const currentDate = new Date()
        const [month, year] = value.split('/').map((item) => parseInt(item, 10))
        const expiryDate = new Date(year + 2000, month, 1)
        return expiryDate > currentDate
      }),
    cvv: yup
      .string()
      .matches(/^[0-9]{3,4}$/, 'Invalid CVV')
      .length(3, 'CVV has only 3 digits')
      .required(VALIDATION_CONTENT.REQUIRED('CVV', language)),
    nameOnCard: yup.string().required(VALIDATION_CONTENT.REQUIRED('name on card', language)),
    walletAddress: yup.string().required(VALIDATION_CONTENT.REQUIRED('wallet address', language))
  })

  const registerFrom = yup.object({
    fullName: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('user name', language))
      .matches(/^[^\d]*$/, 'User name must not contain numbers'),
    email: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('email', language))
      .email(language === 'vi' ? VALIDATION_CONTENT.EMAIL_FORMAT.vi : VALIDATION_CONTENT.EMAIL_FORMAT.en),
    phoneNumber: yup
      .string()
      .min(10, 'Phone number must be ten digits')
      .max(10, 'Phone number must be ten digits')
      .required(VALIDATION_CONTENT.REQUIRED('phone number', language))
      .matches(/^\d+$/, 'Phone number must contain only digits.')
      .matches(/^((0|\+84)(3|5|7|8|9))[0-9]{8}$/, 'Phone number is invalid.')
  })

  const applyValidateFrom = yup.object({
    fullName: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('full name', language))
      .matches(/^[^\d]*$/, 'User name must not contain numbers'),
    gender: yup.number().required(VALIDATION_CONTENT.SELECT('gender', language)),
    phone: yup
      .string()
      .min(10, 'Phone number must be ten digits')
      .max(10, 'Phone number must be ten digits')
      .required(VALIDATION_CONTENT.REQUIRED('phone number', language))
      .matches(/^\d+$/, 'Phone number must contain only digits.')
      .matches(/^((0|\+84)(3|5|7|8|9))[0-9]{8}$/, 'Phone number is invalid.'),
    addressDetail: yup.string().required(VALIDATION_CONTENT.REQUIRED('address detail', language)),
    email: yup
      .string()
      .required(VALIDATION_CONTENT.REQUIRED('email', language))
      .email(VALIDATION_CONTENT.EMAIL_FORMAT[language as 'vi' | 'en'])
  })

  return {
    shippingFrom,
    paymentFrom,
    registerFrom,
    applyValidateFrom
  }
}

export default useValidationForm
