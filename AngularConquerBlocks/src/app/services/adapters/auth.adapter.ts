import { LoginResponse } from "../../components/test/models/auth.model";

export const AuthAdapter = (loginData: {token: LoginResponse}) => loginData.token;