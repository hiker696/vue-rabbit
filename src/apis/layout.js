// function getCategoryAPI()
import axios from "axios";
import httpInstance from "@/utils/http";

export function getCategoryAPI() {
  return httpInstance({
    url: "/home/category/head",
  });
}
