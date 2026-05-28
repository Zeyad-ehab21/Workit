import { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigation } from "@react-navigation/native";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { auth } from "../config/firebase";
import { AuthFormValues, authSchema } from "../validation/authSchema";

export default function LoginScreen() {
  const navigation = useNavigation<any>();
  const [formError, setFormError] = useState("");

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    setValue,
    formState: { errors },
  } = useForm<AuthFormValues>({
    resolver: yupResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: AuthFormValues) => {
    try {
      setFormError("");
      await signInWithEmailAndPassword(auth, data.email, data.password);
    } catch (e: any) {
      switch (e.code) {
        case "auth/user-not-found":
        case "auth/invalid-email":
          setError("email", {
            type: "server",
            message: "Invalid email or email not found",
          });
          break;

        case "auth/wrong-password":
        case "auth/invalid-credential":
          setError("password", {
            type: "server",
            message: "Wrong password",
          });
          break;

        case "auth/too-many-requests":
          setFormError("Too many attempts — try again later");
          break;

        default:
          setFormError("Something went wrong");
      }
    }
  };

  return (
    <LinearGradient
      colors={["#0d0d0d", "#1a1a1a", "#0d0d0d"]}
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
            <Image 
            source={require('../../assets/images/workit.png')}
            style={{ width: 260, height: 100, marginBottom: 10 , marginTop: -100}}
            />
      
      <Text
        style={{
          fontSize: 20,
          color: "#fff",
          fontWeight: "800",
          marginBottom: 15,
        }}
      >
        Welcome Back!
      </Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            value={value}
            onChangeText={(text) => {
              clearErrors("email");
              setFormError("");
              onChange(text);
            }}
            onBlur={() => {
              setValue("email", value.trim().toLowerCase(), {
                shouldValidate: true,
              });
              onBlur();
            }}
            placeholder="Email"
            placeholderTextColor="#555"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            style={{
              backgroundColor: "#1a1a1a",
              color: "#fff",
              padding: 14,
              borderRadius: 10,
              width: "100%",
              marginBottom: 4,
            }}
          />
        )}
      />
      {errors.email && (
        <Text
          style={{
            color: "#ff6b6b",
            fontSize: 11,
            alignSelf: "flex-start",
            marginBottom: 12,
          }}
        >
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
              clearErrors("password");
              setFormError("");
              onChange(text);
            }}
            onBlur={onBlur}
            placeholder="Password"
            placeholderTextColor="#555"
            secureTextEntry
            autoCorrect={false}
            style={{
              backgroundColor: "#1a1a1a",
              color: "#fff",
              padding: 14,
              borderRadius: 10,
              width: "100%",
              marginBottom: 4,
            }}
          />
        )}
      />
      {errors.password && (
        <Text
          style={{
            color: "#ff6b6b",
            fontSize: 11,
            alignSelf: "flex-start",
            marginBottom: 12,
          }}
        >
          {errors.password.message}
        </Text>
      )}

      {formError ? (
        <Text
          style={{
            color: "#ff6b6b",
            fontSize: 12,
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          {formError}
        </Text>
      ) : null}

      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        style={{
          backgroundColor: "#00ffb4",
          borderRadius: 12,
          paddingVertical: 14,
          width: "100%",
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <Text style={{ color: "#000", fontWeight: "800", fontSize: 16 }}>
          Login
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate("ForgotPassword")}
        style={{ alignSelf: "flex-start",marginTop: 8  , marginLeft: 4}}
      >
        <Text style={{ color: "#555", fontSize: 13, fontWeight: "400" }}>
          Forgot Password?
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate("Register")}
        style={{ marginTop: 16 }}
      >
        <Text style={{ color: "#555", fontSize: 13 }}>
          You don't have an account?{" "}
          <Text style={{ color: "#00ffb4", fontWeight: "700" }}>Register</Text>
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}
