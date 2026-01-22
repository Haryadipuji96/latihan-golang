package main

import (
	"encoding/json"
	"net/http"

	"golang.org/x/crypto/bcrypt"
)

type HashRequest struct {
	Password string `json:"password"`
}

type HashResponse struct {
	Hash string `json:"hash"`
}

type CompareRequest struct {
	Password string `json:"password"`
	Hash     string `json:"hash"`
}

type CompareResponse struct {
	Match bool `json:"match"`
}

// CORS MIDDLEWARE
func enableCORS(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
	w.Header().Set("Access-Control-Allow-Methods", "POS   T, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func main() {

	http.HandleFunc("/hash", func(w http.ResponseWriter, r *http.Request) {
		enableCORS(w)

		// HANDLE PREFLIGHT
		if r.Method == http.MethodOptions {
			return
		}

		var body HashRequest
		json.NewDecoder(r.Body).Decode(&body)

		hash, _ := bcrypt.GenerateFromPassword(
			[]byte(body.Password),
			bcrypt.DefaultCost,
		)

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(HashResponse{
			Hash: string(hash),
		})
	})

	http.HandleFunc("/compare", func(w http.ResponseWriter, r *http.Request) {
		enableCORS(w)

		// HANDLE PREFLIGHT
		if r.Method == http.MethodOptions {
			return
		}

		var body CompareRequest
		json.NewDecoder(r.Body).Decode(&body)

		err := bcrypt.CompareHashAndPassword(
			[]byte(body.Hash),
			[]byte(body.Password),
		)

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(CompareResponse{
			Match: err == nil,
		})
	})

	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("API is running"))
})


	http.ListenAndServe(":8080", nil)
}

