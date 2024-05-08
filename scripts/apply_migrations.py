import psycopg2
import os

# Function to apply migrations
def apply_migrations(db_url):
    conn = psycopg2.connect(db_url)
    conn.autocommit = False
    cursor = conn.cursor()
    
    try:
        # Assuming all your SQL files are in a directory called 'db/schemas'
        migration_files = sorted(os.listdir('db/schemas'))  # Sort files to maintain order
        for file in migration_files:
            if file.endswith('.sql') and file != '00_roles.sql':
                print(f"Applying {file}...")
                with open(f'db/schemas/{file}', 'r') as f:
                    sql = f.read()
                    cursor.execute(sql)
        
        conn.commit()  # Commit all changes at once
        print("All migrations applied successfully.")
    except Exception as e:
        print(f"Error applying migrations: {e}")
        conn.rollback()  # Rollback in case of error
    finally:
        cursor.close()
        conn.close()

# Use environment variable for the database URL
if __name__ == "__main__":
    apply_migrations(os.environ['DATABASE_URL'])
