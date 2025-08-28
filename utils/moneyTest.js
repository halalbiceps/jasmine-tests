import {formatCurrency} from '../../scripts/utils/money.js';

describe('Test Suite : Format Currency',() =>{
  it('converts cents to dollars',() =>{
    expect(formatCurrency(2467)).toEqual('24.67');
  });
  it('Works with 0',() =>{
    expect(formatCurrency(0)).toEqual('0.00');
  });
  it('rounds up to the nearest cent',() =>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
  it('rounds down to the nearest cent',() =>{
    expect(formatCurrency(2000.4)).toEqual('20.00');
  });
})