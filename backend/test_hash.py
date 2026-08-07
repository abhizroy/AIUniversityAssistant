from app.auth.hashing import hash_password

password = "Password123"

hashed = hash_password(password)

print("Original :", password)
print("Hashed   :", hashed)