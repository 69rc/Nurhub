# Expo FileSystem API Quick Reference (v54)

## Import Statement
```typescript
import { File, Directory, Paths } from 'expo-file-system';
import * as FileSystemLegacy from 'expo-file-system/legacy'; // For legacy methods
```

## Common Paths
```typescript
Paths.document  // Document directory (persistent)
Paths.cache     // Cache directory (can be cleared by system)
Paths.bundle    // App bundle directory (read-only)
```

## Directory Operations

### Create a Directory
```typescript
const myDir = new Directory(Paths.document, 'my-folder');
myDir.create({ intermediates: true }); // Creates parent directories if needed
```

### Check if Directory Exists
```typescript
if (myDir.exists) {
  console.log('Directory exists');
}
```

### List Directory Contents
```typescript
const items = myDir.list(); // Returns array of File and Directory instances
for (const item of items) {
  if (item instanceof File) {
    console.log('File:', item.name, item.size);
  } else if (item instanceof Directory) {
    console.log('Directory:', item.name);
  }
}
```

### Delete Directory
```typescript
myDir.delete(); // Deletes directory and all contents
```

## File Operations

### Create a File Reference
```typescript
const myFile = new File(Paths.document, 'example.txt');
// or
const myFile = new File(myDir, 'example.txt');
```

### Check if File Exists
```typescript
if (myFile.exists) {
  console.log('File exists');
}
```

### Write to File
```typescript
myFile.write('Hello, world!'); // Synchronous
// or
await myFile.text(); // Asynchronous
```

### Read from File
```typescript
const content = myFile.textSync(); // Synchronous
// or
const content = await myFile.text(); // Asynchronous
```

### Get File Properties
```typescript
console.log(myFile.size);           // File size in bytes
console.log(myFile.exists);         // Boolean
console.log(myFile.name);           // File name
console.log(myFile.extension);      // File extension
console.log(myFile.uri);            // File URI
console.log(myFile.modificationTime); // Last modified timestamp
```

### Delete File
```typescript
myFile.delete();
```

### Copy File
```typescript
const destination = new File(Paths.cache, 'copy.txt');
myFile.copy(destination);
```

### Move File
```typescript
const newLocation = new File(Paths.cache, 'moved.txt');
myFile.move(newLocation);
// Note: myFile.uri is now updated to the new location
```

## Download Files

### Using File.downloadFileAsync (Recommended)
```typescript
const url = 'https://example.com/file.pdf';
const destination = new Directory(Paths.cache, 'downloads');
destination.create();

const downloadedFile = await File.downloadFileAsync(url, destination);
console.log('Downloaded to:', downloadedFile.uri);
```

### Using Legacy API (for progress tracking)
```typescript
import * as FileSystemLegacy from 'expo-file-system/legacy';

const downloadResumable = FileSystemLegacy.createDownloadResumable(
  url,
  fileUri,
  {},
  (downloadProgress) => {
    const progress = downloadProgress.totalBytesWritten / 
                     downloadProgress.totalBytesExpectedToWrite;
    console.log(`Progress: ${(progress * 100).toFixed(2)}%`);
  }
);

const result = await downloadResumable.downloadAsync();
```

## Migration Cheat Sheet

| Old API (Deprecated) | New API |
|---------------------|---------|
| `FileSystem.getInfoAsync(uri)` | `new File(uri).exists` or `new Directory(uri).exists` |
| `FileSystem.makeDirectoryAsync(uri)` | `new Directory(uri).create()` |
| `FileSystem.readDirectoryAsync(uri)` | `new Directory(uri).list()` |
| `FileSystem.deleteAsync(uri)` | `new File(uri).delete()` or `new Directory(uri).delete()` |
| `FileSystem.readAsStringAsync(uri)` | `new File(uri).text()` or `new File(uri).textSync()` |
| `FileSystem.writeAsStringAsync(uri, content)` | `new File(uri).write(content)` |
| `FileSystem.documentDirectory` | `Paths.document.uri` |
| `FileSystem.cacheDirectory` | `Paths.cache.uri` |

## Important Notes

1. **Synchronous vs Asynchronous**: Many operations in the new API can be performed synchronously (e.g., `.exists`, `.size`, `.textSync()`), which can improve performance.

2. **URI Updates**: When you move or rename a file/directory, the `.uri` property is automatically updated.

3. **Type Safety**: The new API provides better TypeScript support with `File` and `Directory` classes.

4. **Legacy API**: Some methods like `createDownloadResumable` are still only available in the legacy API. Import them from `expo-file-system/legacy`.

5. **Error Handling**: Operations that fail will throw errors. Always wrap them in try-catch blocks.

## Example: Complete File Download with Progress

```typescript
import { File, Directory, Paths } from 'expo-file-system';
import * as FileSystemLegacy from 'expo-file-system/legacy';

async function downloadWithProgress(url: string, fileName: string) {
  try {
    // Ensure directory exists
    const downloadDir = new Directory(Paths.document, 'downloads');
    if (!downloadDir.exists) {
      downloadDir.create({ intermediates: true });
    }

    const targetFile = new File(downloadDir, fileName);

    // Check if already downloaded
    if (targetFile.exists) {
      console.log('File already exists');
      return targetFile.uri;
    }

    // Download with progress
    const downloadResumable = FileSystemLegacy.createDownloadResumable(
      url,
      targetFile.uri,
      {},
      (progress) => {
        const percent = (progress.totalBytesWritten / 
                        progress.totalBytesExpectedToWrite) * 100;
        console.log(`Download progress: ${percent.toFixed(2)}%`);
      }
    );

    const result = await downloadResumable.downloadAsync();
    if (result) {
      console.log('Download complete:', result.uri);
      return result.uri;
    }
  } catch (error) {
    console.error('Download failed:', error);
    throw error;
  }
}
```

## Resources

- [Official Expo FileSystem Documentation](https://docs.expo.dev/versions/v54.0.0/sdk/filesystem/)
- [Legacy API Documentation](https://docs.expo.dev/versions/v54.0.0/sdk/filesystem-legacy/)
