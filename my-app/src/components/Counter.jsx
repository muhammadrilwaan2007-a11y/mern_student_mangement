import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <Card className="mt-5 w-full max-w-sm bg-gray-500">
      <CardHeader>
        <CardTitle>Counter App</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <h2 className="text-3xl font-bold text-center">{count}</h2>

        <div className="flex justify-center gap-3">
          <Button onClick={() => setCount(count + 1)}>
            Increment
          </Button>

          <Button variant="outline" onClick={() => setCount(count - 1)}>
            Decrement
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default Counter