// Import the express module
import express from 'express';
import { eq } from 'drizzle-orm';
import { db, pool } from './db/db.js';
import { demoUsers } from './db/schema.js';

// Create an Express application
const app = express();

// Define the port
const PORT = 8000;

// Use JSON middleware
app.use(express.json());

// Define a root GET route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Express server!' });
});

// CRUD API Routes

// CREATE: Add a new user
app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const [newUser] = await db
      .insert(demoUsers)
      .values({ name, email })
      .returning();

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// READ: Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await db.select().from(demoUsers);
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// READ: Get a specific user by ID
app.get('/users/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [user] = await db
      .select()
      .from(demoUsers)
      .where(eq(demoUsers.id, id));

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// UPDATE: Update a user
app.put('/users/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const [updatedUser] = await db
      .update(demoUsers)
      .set({ name, email })
      .where(eq(demoUsers.id, id))
      .returning();

    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE: Delete a user
app.delete('/users/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [deletedUser] = await db
      .delete(demoUsers)
      .where(eq(demoUsers.id, id))
      .returning();

    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// CRUD Example Function
async function demonstrateCRUD() {
  try {
    console.log('Performing CRUD operations demonstration...');

    // CREATE: Insert a new user
    const [newUser] = await db
      .insert(demoUsers)
      .values({ name: 'Demo User', email: 'demo@example.com' })
      .returning();

    if (!newUser) {
      throw new Error('Failed to create user');
    }

    console.log('✅ CREATE: New user created:', newUser);

    // READ: Select the user
    const foundUser = await db.select().from(demoUsers).where(eq(demoUsers.id, newUser.id));
    console.log('✅ READ: Found user:', foundUser[0]);

    // UPDATE: Change the user's name
    const [updatedUser] = await db
      .update(demoUsers)
      .set({ name: 'Updated Demo User' })
      .where(eq(demoUsers.id, newUser.id))
      .returning();

    if (!updatedUser) {
      throw new Error('Failed to update user');
    }

    console.log('✅ UPDATE: User updated:', updatedUser);

    // DELETE: Remove the user
    await db.delete(demoUsers).where(eq(demoUsers.id, newUser.id));
    console.log('✅ DELETE: User deleted.');

    console.log('\nCRUD operations demonstration completed successfully.');
  } catch (error) {
    console.error('❌ Error performing CRUD operations:', error);
  }
}

// Start the server
app.listen(PORT, async () => {
  console.log(`Server is running at http://localhost:${PORT}`);

  // Run CRUD demonstration
  await demonstrateCRUD();

  console.log('\nAPI Endpoints:');
  console.log('GET    /         - Welcome message');
  console.log('GET    /users    - Get all users');
  console.log('GET    /users/:id - Get user by ID');
  console.log('POST   /users    - Create a new user');
  console.log('PUT    /users/:id - Update a user');
  console.log('DELETE /users/:id - Delete a user');
});

// Handle graceful shutdown
process.on('SIGINT', async () => {
  console.log('Closing database pool...');
  await pool.end();
  console.log('Database pool closed.');
  process.exit(0);
});
