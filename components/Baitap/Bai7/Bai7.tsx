import React, { useMemo, useState } from 'react'
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  KeyboardTypeOptions,
} from 'react-native';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface ErrorState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type FormField = keyof FormState;

export default function Bai7() {
     const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState<ErrorState>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (field: FormField, value: string) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: '' } as ErrorState);
  };

  const validateField = (field: FormField, value: string, currentForm: FormState): string => {
    let error = '';

    if (field === 'name' && value.trim().length === 0) {
      error = 'Vui lòng nhập họ tên.';
    } else if (field === 'email') {
      if (value.trim().length === 0) {
        error = 'Vui lòng nhập email.';
      } else if (!EMAIL_REGEX.test(value)) {
        error = 'Email không đúng định dạng.';
      }
    } else if (field === 'password') {
      if (value.trim().length === 0) {
        error = 'Vui lòng nhập mật khẩu.';
      } else if (value.length < 6) {
        error = 'Mật khẩu phải có ít nhất 6 ký tự.';
      }
    } else if (field === 'confirmPassword') {
      if (value.trim().length === 0) {
        error = 'Vui lòng xác nhận mật khẩu.';
      } else if (value !== currentForm.password) {
        error = 'Mật khẩu không trùng khớp.';
      }
    }
    return error;
  };

  const handleBlur = (field: FormField) => {
    const error = validateField(field, form[field], form);
    setErrors((prevErrors) => ({ ...prevErrors, [field]: error }) as ErrorState);
  };

  const validateFullFormOnSubmit = (): boolean => {
    let isValid = true;
    let newErrors: ErrorState = { name: '', email: '', password: '', confirmPassword: '' };
    const fields: FormField[] = Object.keys(form) as FormField[];

    fields.forEach(field => {
      const error = validateField(field, form[field], form);
      newErrors[field] = error;
      if (error) {
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const isFormValid: boolean = useMemo(() => {
    const allFieldsFilled = Object.values(form).every(val => val.trim().length > 0);
    const noVisibleErrors = Object.values(errors).every(err => err === '');
    const isEmailValid = EMAIL_REGEX.test(form.email);
    const isPasswordLongEnough = form.password.length >= 6;
    const passwordsMatch = form.password === form.confirmPassword;

    return allFieldsFilled && noVisibleErrors && isEmailValid && isPasswordLongEnough && passwordsMatch;
  }, [form, errors]);


  const handleSubmit = () => {
    const isValid = validateFullFormOnSubmit();

    if (isValid) {
      Alert.alert(
        'Đăng ký Thành công!',
        'Tài khoản đã được tạo thành công.',
        [{ text: 'OK', onPress: () => {
            
            setForm({ name: '', email: '', password: '', confirmPassword: '' });
            setErrors({ name: '', email: '', password: '', confirmPassword: '' });
        } }]
      );
    }
  };

  const renderInput = (
    field: FormField,
    label: string,
    placeholderText: string,
    keyboardType: KeyboardTypeOptions = 'default',
    secure: boolean = false
  ) => {
    const value: string = form[field];
    const error: string = errors[field];
    const isError: boolean = !!error;
    
    const borderStyle = isError ? styles.inputErrorBorder : styles.inputDefaultBorder;
    const showLabel = isError || value;
    const finalPlaceholder = isError ? label : (!showLabel ? placeholderText : '');
    const placeholderColor = isError ? '#ff0000' : '#888';
    return (
      <View style={styles.fieldContainer} key={field}>
        {showLabel && (
          <Text style={[styles.inputLabel, isError && styles.errorText]}>
            {label}
          </Text>
        )}

        <TextInput
          style={[styles.input, borderStyle, !showLabel && styles.inputWithPlaceholder]}
          placeholder={finalPlaceholder}
          value={value}
          onChangeText={(text) => handleChange(field, text)}
          onBlur={() => handleBlur(field)}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          placeholderTextColor={placeholderColor}
        />
        {isError && <Text style={styles.errorText}>{error}</Text>}
      </View>
    );
  };

  return (
    <View style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.header}>Tạo tài khoản</Text>

          {renderInput('name', 'Họ và tên', 'Họ và tên')}

          {renderInput('email', 'Email', 'Email', 'email-address')}

          {renderInput('password', 'Mật khẩu', 'Mật khẩu', 'default', true)}

          {renderInput('confirmPassword', 'Xác nhận mật khẩu', 'Xác nhận mật khẩu', 'default', true)}

          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: isFormValid ? '#1e90ff' : '#cccccc' }
            ]}
            onPress={handleSubmit}
            disabled={!isFormValid}
          >
            <Text style={styles.buttonText}>ĐĂNG KÝ</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
    safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#000',
  },
  fieldContainer: {
    marginBottom: 20,
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  input: {
    height: 45,
    paddingHorizontal: 15,
    borderRadius: 5,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  inputDefaultBorder: {
    borderWidth: 1,
    borderColor: '#ccc',
  },
  inputErrorBorder: {
    borderWidth: 1,
    borderColor: '#ff0000',
  },
  inputWithPlaceholder: {
    marginTop: 0, 
    marginBottom: 0,
  },
  errorText: {
    color: '#ff0000',
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginTop: 20,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});