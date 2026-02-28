import pandas as pd
from datasets import load_dataset

# Load the dataset from Hugging Face
dataset = load_dataset("NxtGenIntern/IT_Job_Roles_Skills_Certifications_Dataset")
data = dataset['train']  # Assuming the data is in the 'train' split

# Convert to DataFrame
df = pd.DataFrame(data)

# Print column names
print("\nColumn names in the dataset:")
print(df.columns.tolist())

# Print initial shape
print(f"\nInitial shape: {df.shape}")

# Remove duplicates
df_no_duplicates = df.drop_duplicates()

# Print shape after removing duplicates
print(f"Shape after removing duplicates: {df_no_duplicates.shape}")

# Remove rows with any empty values
df_clean = df_no_duplicates.dropna()

# Print final shape
print(f"Final shape after removing empty values: {df_clean.shape}")

# Save the cleaned dataset
df_clean.to_json('cleaned_dataset.json', orient='records', indent=4)

print("\nCleaned dataset has been saved to 'cleaned_dataset.json'") 