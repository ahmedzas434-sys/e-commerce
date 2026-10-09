"use server";

import z from "zod";
import { schema } from "../schema/signUpSchema";
import type { signUpActionType, signUpSchemaType } from "../types/signUpTypes";
import { apiClient } from "@/shared/services/apiClient";
import { isAxiosError, type AxiosRequestConfig } from "axios";

export async function signUpAction(
  values: signUpSchemaType,
): Promise<signUpActionType> {
  const { success, error, data } = schema.safeParse(values);

  if (!success) {
    const { fieldErrors } = z.flattenError(error);
    return {
      success,
      message: "Please review the highlighted fields and correct any errors.",
      fieldErrors,
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "/auth/signup",
      method: "POST",
      data: data,
    };
    await apiClient.request(options);

    return {
      success: true,
      message: "Your account has been created successfully!",
    };
  } catch (error) {
    if (isAxiosError(error)) {
      return {
        success: false,
        message: error.response?.data.message ??
          "We couldn't create your account. Please check your information and try again.",
      };
    }

    return {
      success: false,
      message:
        "Something went wrong while creating your account. Please try again later.",
    };
  }
}
