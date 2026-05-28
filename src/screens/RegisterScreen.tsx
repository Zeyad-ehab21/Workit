import { useState } from 'react'
import { ActivityIndicator, Image, Text, TextInput, TouchableOpacity } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { useNavigation } from '@react-navigation/native'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { authSchema, AuthFormValues } from '../validation/authSchema'
import { useAuth } from '../context/AuthContext'

export default function RegisterScreen() {
  const navigation = useNavigation<any>()
  const [formError, setFormError] = useState('')
const { register } = useAuth()

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    setValue,
    formState: { errors , isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: yupResolver(authSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
    reValidateMode: 'onChange',
  })

  const onSubmit = async (data: AuthFormValues) => {
  try {
    setFormError('')
    await register(data.email, data.password)
  } catch (e: any) {
    switch (e.code) {
      case 'auth/email-already-in-use':
        setError('email', {
          type: 'server',
          message: 'Email already registered',
        })
        break

      case 'auth/invalid-email':
        setError('email', {
          type: 'server',
          message: 'Invalid email',
        })
        break

      case 'auth/weak-password':
        setError('password', {
          type: 'server',
          message: 'Password is too weak',
        })
        break

      default:
        setFormError('Something went wrong — try again')
    }
  }
}


  return (
    <LinearGradient
      colors={['#0d0d0d', '#1a1a1a', '#0d0d0d']}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}
    >
      <Image 
      source={require('../../assets/images/workit.png')}
      style={{ width: 260, height: 100, marginBottom: 10 , marginTop: -100}}
      />


      <Text style={{ fontSize: 20, color: '#fff', fontWeight: '800', marginBottom: 32 }}>
        Create Account
      </Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={(text) => {
              clearErrors('email')
              setFormError('')
              onChange(text)
            }}
            onBlur={() => {
              setValue('email', value.trim().toLowerCase(), { shouldValidate: true })
              onBlur()
            }}
            placeholder="Email"
            placeholderTextColor="#555"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            style={{
              backgroundColor: '#1a1a1a',
              color: '#fff',
              padding: 14,
              borderRadius: 10,
              width: '100%',
              marginBottom: 4,
            }}
          />
        )}
      />
      {errors.email && (
        <Text style={{ color: '#ff6b6b', fontSize: 11, alignSelf: 'flex-start', marginBottom: 12 }}>
          {errors.email.message}
        </Text>
      )}

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={(text) => {
              clearErrors('password')
              setFormError('')
              onChange(text)
            }}
            onBlur={onBlur}
            placeholder="Password"
            placeholderTextColor="#555"
            secureTextEntry
            autoCorrect={false}
            style={{
              backgroundColor: '#1a1a1a',
              color: '#fff',
              padding: 14,
              borderRadius: 10,
              width: '100%',
              marginBottom: 4,
            }}
          />
        )}
      />
      {errors.password && (
        <Text style={{ color: '#ff6b6b', fontSize: 11, alignSelf: 'flex-start', marginBottom: 12 }}>
          {errors.password.message}
        </Text>
      )}

      {formError ? (
        <Text style={{ color: '#ff6b6b', fontSize: 12, marginBottom: 12, textAlign: 'center' }}>
          {formError}
        </Text>
      ) : null}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        style={{
          backgroundColor: '#00ffb4',
          borderRadius: 12,
          paddingVertical: 14,
          width: '100%',
          alignItems: 'center',
          marginTop: 20,
        }}
      >
      {isSubmitting ? (
    <ActivityIndicator color="#000" size="small" />
  ) : (
    <Text style={{ color: '#000', fontWeight: '800', fontSize: 16 }}>
      Register
    </Text>
  )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('LoginScreen')}
        style={{ marginTop: 16 }}
      >
        <Text style={{ color: '#555', fontSize: 13 }}>
          Already have an account?{' '}
          <Text style={{ color: '#00ffb4', fontWeight: '700' }}>Login</Text>
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  )
}
